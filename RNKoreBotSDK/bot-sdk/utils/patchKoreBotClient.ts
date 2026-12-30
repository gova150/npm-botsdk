import { Platform } from 'react-native';
import KoreBotClient, {
  RTM_EVENT,
  APP_STATE,
  ApiService,
} from 'rn-kore-bot-socket-lib-v79';
import { captureSessionFromMessage, clearSessionId } from './SessionManager';
import { CONNECTION_STATE } from '../constants/Constant';

/** Emitted by the client whenever `getConnectionStatus()` changes. */
export const CONNECTION_STATUS_EVENT = 'connection_status';
export const CONNECTION_STATUS = {
  CONNECTING: 'connecting',
  CONNECTED: 'connected',
  /** All automatic attempts failed; waiting for `retryConnection()`. */
  FAILED: 'failed',
  /** The platform ended the session (`Session_End`, or close code 1000). */
  ENDED: 'ended',
};

const LOGIN_RETRY_DELAYS = [2000, 4000, 8000];
const SLOW_FAILURE_MS = 10000;
const MAX_SOCKET_RETRIES = 5;
const PING_REPLY_TIMEOUT_MS = 3000;
/** Limit for each step: host token, jwtgrant, socket URL, socket opening. */
const STEP_TIMEOUT_MS = 30000;
/** The platform's closing message arrives just after `Session_End`. */
const SESSION_END_DELAY_MS = 2000;

/** Why a bot config cannot be used to log in, or undefined if it can. */
const getConfigError = (config: any): string | undefined => {
  if (!config) {
    return 'BotConfigModel object cannot be null';
  }
  const {getJwtToken, jwtToken} = config;
  const hasDynamicToken =
    typeof getJwtToken === 'function' || typeof getJwtToken?.then === 'function';
  const hasStaticToken =
    (typeof jwtToken === 'string' && jwtToken.length > 0) ||
    (typeof getJwtToken === 'string' && getJwtToken.length > 0);

  if (hasDynamicToken || hasStaticToken) {
    if (!config.botId || !config.botUrl || !config.botName) {
      return 'BotConfigModel requires botName, botId, and botUrl when jwtToken or getJwtToken is provided';
    }
  } else if (
    // Legacy STS validation (only needed if generating test tokens via Kore STS endpoint)
    !config.botId ||
    !config.clientId ||
    !config.clientSecret ||
    !config.botUrl ||
    !config.identity ||
    !config.value_aud
  ) {
    return 'BotConfigModel object has some values are missing';
  }
  return undefined;
};

/**
 * Patches KoreBotClient prototype to properly support:
 * 1. Enterprise dynamic JWT token callback (`getJwtToken`)
 * 2. Pre-fetched static JWT token (`jwtToken`)
 * 3. Custom data object (`customData`)
 * 4. Guarantees `botInfo` is ALWAYS initialized on the client instance so
 *    Kore.ai's `/api/oAuth/token/jwtgrant`, `/api/rtm/start`, and message endpoints
 *    receive valid bot credentials and custom data without requiring fake `clientId`/`clientSecret`.
 */
export function applyKoreBotClientPatches() {
  try {
    const clientInstance = KoreBotClient.getInstance();

    const patchClientSend = (target: any) => {
      if (
        !target ||
        typeof target.send !== 'function' ||
        (target.send as any).__hasSendPatch
      ) {
        return;
      }
      const originalSend = target.send;
      const wrappedSend = function (this: any, message: any) {
        if (message) {
          // The user wrote again: the platform continues with a new session.
          if (message.resourceid === '/bot.message' && !message.event) {
            clearTimeout(this.sessionEndTimer);
          }
          // Ensure customData is synchronized onto outgoing message payload and botInfo
          const customData =
            this.botInfo?.customData ||
            this.customData ||
            this.botConfig?.customData;

          if (customData && typeof customData === 'object') {
            if (this.botInfo) {
              this.botInfo.customData = {
                ...(this.botInfo.customData || {}),
                ...customData,
              };
            }
            if (message.botInfo) {
              message.botInfo.customData = {
                ...(message.botInfo.customData || {}),
                ...customData,
              };
            }
            if (message.message) {
              message.message.customData = {
                ...(message.message.customData || {}),
                ...customData,
              };
            }
          }

          if (__DEV__ && message.type !== 'ping') {
            console.log('📤 [WebSocket Sent]:', JSON.stringify(message, null, 2));
          }
        }
        return originalSend.call(this, message);
      };
      (wrappedSend as any).__hasSendPatch = true;
      target.send = wrappedSend;
    };

    patchClientSend(clientInstance);

    const proto = Object.getPrototypeOf(clientInstance);
    if (!proto || proto.__hasJwtPatchV2) {
      return;
    }
    proto.__hasJwtPatchV2 = true;

    const originalGetInstance = KoreBotClient.getInstance?.bind(KoreBotClient);
    if (typeof originalGetInstance === 'function') {
      KoreBotClient.getInstance = function () {
        const instance = originalGetInstance();
        patchClientSend(instance);
        return instance;
      };
    }

    // Helper to safely populate botInfo on the KoreBotClient instance
    const ensureBotInfo = (client: any, config?: any) => {
      const cfg = config || client?.botConfig;
      if (!cfg) return;

      const botName = cfg.botName || '';
      const botId = cfg.botId || '';
      const identity = cfg.identity || client.userInfo?.identity || '';
      const userName = cfg.userName || '';

      // Extract customData (React Native style)
      const userCustomData =
        cfg.customData ||
        cfg.botCustomData ||
        client.customData ||
        {};

      const mergedCustomData: Record<string, any> = {
        ...(typeof userCustomData === 'object' && !Array.isArray(userCustomData)
          ? userCustomData
          : {}),
        ...(identity ? { identity } : {}),
        ...(userName ? { userName } : {}),
      };

      if (!client.botCustomData) {
        client.botCustomData = new Map();
      }
      if (client.botCustomData?.set) {
        for (const [key, value] of Object.entries(mergedCustomData)) {
          client.botCustomData.set(key, value);
        }
      }

      client.customData = mergedCustomData;
      client.botUrl = cfg.botUrl || client.botUrl || '';

      // Set internal botInfo required by Kore.ai backend
      client.botInfo = {
        chatBot: botName,
        taskBotId: botId,
        botName: botName,
        botId: botId,
        name: botName,
        _id: botId,
        customData: mergedCustomData,
        channelClient: Platform.OS,
      };

      if (typeof client.initialize === 'function') {
        client.initialize(client.botInfo, client.botCustomData);
      }
    };

    // 1. Patch initializeBotClient: Allow JWT auth (getJwtToken or jwtToken) without clientId/clientSecret
    proto.initializeBotClient = function (config: any, isFirstTime?: boolean) {
      const configError = getConfigError(config);
      if (configError) {
        throw new Error(configError);
      }

      this.botConfig = config;
      this.loginRetryCount = 0;
      this.reconnectAttemptCount = 0;
      ensureBotInfo(this, config);
      this.connectToBot(config, isFirstTime);
    };

    // 2. Connection handling. Login failures are retried, sending is blocked by
    // KoreChat unless the status is CONNECTED, and work started before a
    // disconnect() / newer login is dropped via `connectionId`.
    const setStatus = (client: any, status?: string) => {
      // Webhook bots have no socket, so there is nothing to track.
      const next = client.botConfig?.isWebHook ? undefined : status;
      if (client.connectionStatus === next) return;
      client.connectionStatus = next;
      client.emit(CONNECTION_STATUS_EVENT, next);
    };

    const nextConnectionId = (client: any): number => {
      clearTimeout(client.loginTimer);
      clearTimeout(client.stepTimer);
      clearTimeout(client.sessionEndTimer);
      client.connectionId = (client.connectionId || 0) + 1;
      return client.connectionId;
    };

    /** The platform ended the session: close the socket and don't reconnect. */
    const endSession = (client: any) => {
      nextConnectionId(client);
      clearTimeout(client.reconnectTimer);
      clearInterval(client.pingTimer);
      const ws = client.webSocket;
      client.webSocket = undefined;
      client.isConnecting = false;
      client.isReconnectAttemptRequired = false;
      client.connectionState = CONNECTION_STATE.DISCONNECTED;
      ws?.close();
      setStatus(client, CONNECTION_STATUS.ENDED);
    };

    // An idle session ends with `Session_End` while the socket stays open. If it
    // was missed (e.g. app in background), `Bot_Active` reports the session as
    // inactive after the reconnect. `chatSessionId` is the open chat's session
    // and is not restored from storage, so a fresh launch never matches.
    const trackSessionEnd = (client: any, message: any) => {
      if (!message || client.botConfig?.isWebHook) return;
      const { type, sessionId } = message;
      const recent = message.recentSessionInfo;
      const currentId = client.chatSessionId;
      let isEnded = false;

      if (type === 'Session_Start') {
        clearTimeout(client.sessionEndTimer);
        client.chatSessionId = sessionId;
      } else if (type === 'bot_response') {
        client.chatSessionId = sessionId || currentId;
      } else if (type === 'Bot_Active') {
        if (recent?.isActive === true) {
          client.chatSessionId = recent.sessionId;
        }
        isEnded =
          !!currentId &&
          recent?.sessionId === currentId &&
          recent.isActive === false;
      } else if (type === 'Session_End') {
        // A late event of a previous session must not end the current one.
        isEnded = !sessionId || !currentId || sessionId === currentId;
      }

      if (isEnded) {
        clearTimeout(client.sessionEndTimer);
        client.sessionEndTimer = setTimeout(
          () => endSession(client),
          SESSION_END_DELAY_MS,
        );
      }
    };

    const failConnection = (client: any, message: string) => {
      setStatus(client, CONNECTION_STATUS.FAILED);
      client.emit(RTM_EVENT.ERROR, {
        message,
        isBack: false,
        isConnectionFailure: true,
      });
    };

    const onLoginFailed = (
      client: any,
      message: string,
      isFirstTime: boolean,
      startedAt: number,
    ) => {
      client.isConnecting = false;
      const attempt = client.loginRetryCount || 0;
      // A slow failure already went through the API layer's own network retries.
      const isRetriable = Date.now() - startedAt < SLOW_FAILURE_MS;
      if (client.botConfig?.isWebHook) {
        client.emit(RTM_EVENT.ERROR, { message, isBack: false });
      } else if (isRetriable && attempt < LOGIN_RETRY_DELAYS.length) {
        client.loginRetryCount = attempt + 1;
        clearTimeout(client.loginTimer);
        client.loginTimer = setTimeout(
          () => client.connectToBot(client.botConfig, isFirstTime),
          LOGIN_RETRY_DELAYS[attempt],
        );
      } else {
        failConnection(client, message);
      }
    };

    /** Fails the login if the current step gets no answer; a late one is ignored. */
    const startStepTimer = (client: any, step: string, isFirstTime: boolean) => {
      const id = client.connectionId;
      const startedAt = Date.now();
      clearTimeout(client.stepTimer);
      client.stepTimer = setTimeout(() => {
        if (id !== client.connectionId) return;
        nextConnectionId(client);
        const ws = client.webSocket;
        client.webSocket = undefined;
        client.connectionState = CONNECTION_STATE.DISCONNECTED;
        ws?.close();
        onLoginFailed(client, `${step} timed out`, isFirstTime, startedAt);
      }, STEP_TIMEOUT_MS);
    };

    proto.getConnectionStatus = function () {
      return this.connectionStatus;
    };

    /** Resolves the JWT from the config, or from the STS endpoint. */
    const resolveJwtToken = async (client: any, isFirstTime: boolean) => {
      const { getJwtToken, jwtToken } = client.botConfig;
      let token: any;
      if (typeof getJwtToken === 'function') {
        token = await getJwtToken();
      } else if (getJwtToken || jwtToken) {
        token = await (getJwtToken || jwtToken);
      } else {
        const apiService: any = new ApiService(client.botConfig.botName + '', client);
        token = await new Promise((resolve, reject) => {
          apiService.getJwtToken(client.botConfig, isFirstTime, resolve, reject);
        });
      }
      if (!token || typeof token !== 'string') {
        throw new Error('Invalid JWT token returned: expected non-empty string');
      }
      return token;
    };

    proto.createJwtToken = async function (
      config: any,
      isFirstTime: boolean = true,
    ) {
      if (!this.botConfig && config) {
        this.botConfig = config;
      }
      if (!this.botConfig) return;

      const id = nextConnectionId(this);
      const startedAt = Date.now();
      setStatus(this, CONNECTION_STATUS.CONNECTING);
      ensureBotInfo(this, config || this.botConfig);

      let token: string;
      startStepTimer(this, 'JWT token', isFirstTime);
      try {
        token = await resolveJwtToken(this, isFirstTime);
      } catch (err: any) {
        if (id === this.connectionId) {
          clearTimeout(this.stepTimer);
          onLoginFailed(
            this,
            'Failed to get JWT token: ' + (err?.message || err),
            isFirstTime,
            startedAt,
          );
        }
        return;
      }
      if (id !== this.connectionId) return;
      clearTimeout(this.stepTimer);

      this.jwtToken = token;
      if (this.botConfig.isWebHook) {
        this.getWebhookMeta(this.botConfig, isFirstTime);
      } else {
        await this.connectWithJwToken(token, !isFirstTime);
      }
    };

    // 3. Exchange the JWT for a session, then open the socket.
    proto.connectWithJwToken = async function (
      jwtToken: string,
      isReconnectionAttempt: boolean,
    ) {
      if (this.isConnecting) {
        return false;
      }
      this.jwtToken = jwtToken;
      ensureBotInfo(this);

      const id = this.connectionId;
      const startedAt = Date.now();
      startStepTimer(this, 'JWT grant', !isReconnectionAttempt);
      const apiService = new ApiService(this.botConfig?.botUrl + '', this);
      await apiService.getJwtGrant(
        jwtToken,
        isReconnectionAttempt,
        () => {
          this.emit(RTM_EVENT.CONNECTING);
        },
        async (response: any) => {
          if (id !== this.connectionId) return;
          clearTimeout(this.stepTimer);
          // Without it no socket can be opened, and the lib would log in again
          // in an endless loop.
          if (!response?.authorization?.accessToken) {
            onLoginFailed(
              this,
              'JWT Grant returned no authorization',
              !isReconnectionAttempt,
              startedAt,
            );
            return;
          }
          this.userInfo = response.userInfo;
          this.authorization = response.authorization;
          this.emit(RTM_EVENT.ON_JWT_TOKEN_AUTHORIZED);
          if (this.appState === APP_STATE.ACTIVE) {
            await this.initSocketConnection(isReconnectionAttempt);
          }
        },
        (error: any) => {
          if (id !== this.connectionId) return;
          clearTimeout(this.stepTimer);
          onLoginFailed(
            this,
            'JWT Grant Authorization Failed: ' +
              (error?.message || error || 'Please verify bot configuration and JWT token'),
            !isReconnectionAttempt,
            startedAt,
          );
        },
      );
      return true;
    };

    proto.getRtmUrl = async function (isReconnectionAttempt: boolean) {
      const id = this.connectionId;
      const startedAt = Date.now();
      startStepTimer(this, 'Socket URL', !isReconnectionAttempt);
      const apiService: any = new ApiService(this.botConfig?.botUrl + '', this);
      await apiService.getRtmUrl(
        isReconnectionAttempt,
        (response: any) => {
          if (id === this.connectionId) {
            this.connect(response, isReconnectionAttempt);
          }
        },
        (error: any) => {
          if (id !== this.connectionId) return;
          clearTimeout(this.stepTimer);
          const attempt = this.loginRetryCount || 0;
          if (
            error?.response?.status === 401 &&
            attempt < LOGIN_RETRY_DELAYS.length
          ) {
            // Expired session: log in again right away.
            this.loginRetryCount = attempt + 1;
            this.refreshTokenAndReconnect(!isReconnectionAttempt);
          } else {
            onLoginFailed(this, 'Error:' + error, !isReconnectionAttempt, startedAt);
          }
        },
      );
    };

    // Same as the socket lib's version, but the pending login can be cancelled.
    proto.refreshTokenAndReconnect = async function (isFirstTime: boolean) {
      nextConnectionId(this);
      clearTimeout(this.reconnectTimer);
      clearInterval(this.pingTimer);
      this.reconnectAttemptCount = 0;
      this.userInfo = null;
      this.authorization = null;
      this.sessionActive = false;
      this.isConnecting = false;
      this.connectionState = CONNECTION_STATE.DISCONNECTED;
      const oldSocket = this.webSocket;
      this.webSocket = undefined;
      oldSocket?.close();
      if (!this.botConfig) return;
      setStatus(this, CONNECTION_STATUS.CONNECTING);
      this.loginTimer = setTimeout(
        () => this.connectToBot(this.botConfig, isFirstTime),
        500,
      );
    };

    /** Starts over with a fresh set of retries ("Try again", network is back). */
    proto.retryConnection = function () {
      this.loginRetryCount = 0;
      return this.refreshTokenAndReconnect(!this.isConnectAtleastOnce);
    };

    /** Uses the host's latest config (e.g. a new token) from the next login on. */
    proto.updateBotConfig = function (config: any) {
      if (
        this.botConfig &&
        config?.botId === this.botConfig.botId &&
        !getConfigError(config)
      ) {
        this.botConfig = config;
      }
    };

    /** The app is back in the foreground after `awayMs`. */
    proto.resumeConnection = function (awayMs: number) {
      if (
        this.connectionStatus === CONNECTION_STATUS.CONNECTING &&
        awayMs >= STEP_TIMEOUT_MS
      ) {
        // The login that was running when the app was suspended is stale.
        this.retryConnection();
        return;
      }
      this.checkSocketAndReconnect();
    };

    // The lib silently gives up after 5 failed sockets; report it instead.
    const originalReconnect = proto.reconnect;
    proto.reconnect = function (...args: any[]) {
      if (this.isReconnectAttemptRequired) {
        if (this.reconnectAttemptCount >= MAX_SOCKET_RETRIES) {
          this.isConnecting = false;
          failConnection(this, 'Unable to connect to the bot.');
          return;
        }
        setStatus(this, CONNECTION_STATUS.CONNECTING);
      }
      return originalReconnect.apply(this, args);
    };

    // Called when the network returns. The lib always closed the socket and
    // logged in again; only do that if the socket no longer answers.
    const originalCheckSocket = proto.checkSocketAndReconnect;
    proto.checkSocketAndReconnect = function () {
      if (this.botConfig?.isWebHook) {
        return originalCheckSocket.call(this);
      }
      // Nothing to restore (closed on purpose), or already reconnecting.
      if (
        !this.connectionStatus ||
        this.connectionStatus === CONNECTION_STATUS.ENDED ||
        this.connectionStatus === CONNECTION_STATUS.CONNECTING
      ) {
        return;
      }
      const ws = this.webSocket;
      if (ws?.readyState !== WebSocket.OPEN) {
        this.retryConnection();
        return;
      }
      const checkedAt = Date.now();
      this.send({ type: 'ping' });
      setTimeout(() => {
        if (this.webSocket === ws && !(ws.lastMessageAt >= checkedAt)) {
          this.retryConnection();
        }
      }, PING_REPLY_TIMEOUT_MS);
    };

    const originalDisconnect = proto.disconnect;
    proto.disconnect = function () {
      nextConnectionId(this);
      this.loginRetryCount = 0;
      this.connectionStatus = undefined;
      this.chatSessionId = undefined;
      return originalDisconnect.call(this);
    };

    // An 'error' event throws when nobody listens, e.g. a login that fails
    // after the chat was closed. Log it instead.
    const originalEmit = proto.emit;
    proto.emit = function (event: any, ...args: any[]) {
      if (event === RTM_EVENT.ERROR && this.listenerCount(event) === 0) {
        console.warn('KoreBot error with no listener:', args[0]?.message);
        return false;
      }
      return originalEmit.call(this, event, ...args);
    };

    const originalConnect = proto.connect;
    proto.connect = function (data: any, isReconnectionAttempt: boolean) {
      // The session was closed or reset while the socket URL was loading.
      if (!this.authorization) {
        return;
      }
      originalConnect.call(this, data, isReconnectionAttempt);

      const ws = this.webSocket;
      if (!ws) return;
      startStepTimer(this, 'Socket connection', !isReconnectionAttempt);
      const { onopen, onmessage, onerror, onclose } = ws;

      ws.onopen = (event: any) => {
        if (this.webSocket !== ws) return;
        clearTimeout(this.stepTimer);
        this.isConnecting = false;
        this.loginRetryCount = 0;
        setStatus(this, CONNECTION_STATUS.CONNECTED);
        onopen?.call(ws, event);
      };
      ws.onmessage = (event: any) => {
        if (this.webSocket !== ws) return;
        ws.lastMessageAt = Date.now();
        onmessage?.call(ws, event);
      };
      // Late events of a replaced socket must not touch the current one.
      ws.onerror = (event: any) => {
        if (this.webSocket !== ws) return;
        clearTimeout(this.stepTimer);
        onerror?.call(ws, event);
      };
      ws.onclose = (event: any) => {
        if (this.webSocket !== ws) return;
        clearTimeout(this.stepTimer);
        onclose?.call(ws, event);
        // The lib ignores a normal close (1000) and keeps reporting CONNECTED.
        // Closes started by the SDK clear `webSocket` first, so this one came
        // from the platform: the session is over.
        if (event?.code === 1000) {
          endSession(this);
        }
      };
    };

    // 4. Runtime helpers to dynamically update or get customData on the client instance
    proto.setCustomData = function (customData: any) {
      if (!customData || typeof customData !== 'object') return;
      const existing = this.botInfo?.customData || this.customData || {};
      const updated = { ...existing, ...customData };
      this.customData = updated;
      if (!this.botInfo) {
        this.botInfo = {};
      }
      this.botInfo.customData = updated;
      if (!this.botCustomData) {
        this.botCustomData = new Map();
      }
      if (this.botCustomData?.set) {
        for (const [k, v] of Object.entries(updated)) {
          this.botCustomData.set(k, v);
        }
      }
    };

    proto.getCustomData = function () {
      return this.botInfo?.customData || this.customData || {};
    };

    // 5. Log all incoming WebSocket messages and patch prototype send if present
    patchClientSend(proto);

    const originalOnMessage = proto.onMessage;
    proto.onMessage = function (messageData: any, isJsonObj: boolean = false) {
      try {
        const parsed = isJsonObj ? messageData : JSON.parse(messageData);
        if (__DEV__ && parsed?.type !== 'pong') {
          console.log('📥 [WebSocket Received]:', JSON.stringify(parsed, null, 2));
        }
        // Capture sessionId here: the socket lib drops Bot_Active and
        // Session_Start before they reach ON_MESSAGE listeners.
        captureSessionFromMessage(
          parsed,
          this.botInfo?.botId || this.botConfig?.botId,
          this.userInfo?.userId,
        );
        trackSessionEnd(this, parsed);
      } catch (e) {}
      return originalOnMessage.call(this, messageData, isJsonObj);
    };

    // Chat session caching & minimize state helpers
    let cachedMessagesList: any[] = [];
    let isClientMinimized = false;
    const sessionResetListeners = new Set<() => void>();

    proto.setCachedMessages = function (messages: any[]) {
      cachedMessagesList = Array.isArray(messages) ? [...messages] : [];
    };

    proto.getCachedMessages = function () {
      return cachedMessagesList;
    };

    proto.clearCachedMessages = function () {
      cachedMessagesList = [];
    };

    proto.setMinimized = function (minimized: boolean) {
      isClientMinimized = !!minimized;
    };

    proto.isMinimized = function () {
      return isClientMinimized;
    };

    proto.onSessionReset = function (listener: () => void) {
      if (typeof listener === 'function') {
        sessionResetListeners.add(listener);
      }
      return () => {
        sessionResetListeners.delete(listener);
      };
    };

    proto.clearMinimizeState = function () {
      cachedMessagesList = [];
      isClientMinimized = false;
    };

    proto.resetSession = function () {
      this.clearMinimizeState();
      clearSessionId();

      try {
        sessionResetListeners.forEach(listener => {
          try {
            listener();
          } catch (e) {}
        });
      } catch (e) {}

      try {
        if (typeof this.disconnect === 'function') {
          this.disconnect();
        }
      } catch (e) {}

      this.jwtToken = undefined;
      this.userInfo = null;
      this.authorization = null;
      this.botConfig = undefined;
      this.customData = undefined;
      this.botCustomData = new Map();
      this.botInfo = undefined;
    };
  } catch (e) {
    // Fail-safe
  }
}

/**
 * Resets the active Kore chatbot session, clearing minimized/cached
 * message state, disconnecting the WebSocket, and clearing stored user/auth context.
 * Call this when a user logs out of the host application.
 */
export function resetSession(): void {
  try {
    applyKoreBotClientPatches();
    const client: any = KoreBotClient.getInstance();
    if (typeof client?.resetSession === 'function') {
      client.resetSession();
    } else if (typeof client?.disconnect === 'function') {
      client.disconnect();
    }
  } catch (err) {
    console.warn('Error resetting KoreBot session:', err);
  }
}

// Automatically apply patches upon module load
applyKoreBotClientPatches();
