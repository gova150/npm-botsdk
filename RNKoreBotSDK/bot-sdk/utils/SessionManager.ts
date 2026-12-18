import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Tracks the Kore.ai conversation sessionId taken from incoming socket/webhook
 * messages:
 *  - `Bot_Active`     -> recentSessionInfo.sessionId (current only if isActive)
 *  - `Session_Start`  -> fresh sessionId
 *  - `bot_response`   -> sessionId on every message (keeps us in sync after reconnects)
 *
 * In-memory state is the source of truth (sync reads); every change is written
 * through to AsyncStorage, keyed per bot + user, so it survives app restarts.
 *
 * Internal to the SDK: not exported from src/index.tsx. Import from
 * '../utils/SessionManager' (or relative path) inside bot-sdk code.
 */

export interface SessionInfo {
  sessionId?: string;
  recentSessionId?: string;
  recentIsActive?: boolean;
}

type SessionIdListener = (sessionId: string | undefined) => void;

const STORAGE_PREFIX = 'kore_session_info';

let info: SessionInfo = {};
let storageKey: string | undefined;
const listeners = new Set<SessionIdListener>();

const buildStorageKey = (botId?: string, userId?: string): string =>
  `${STORAGE_PREFIX}:${botId || 'unknown'}:${userId || 'unknown'}`;

const persist = () => {
  if (!storageKey) return;
  AsyncStorage.setItem(storageKey, JSON.stringify(info)).catch(() => {});
};

const notify = () => {
  listeners.forEach(listener => {
    try {
      listener(info.sessionId);
    } catch (e) {}
  });
};

const setCurrentSessionId = (sessionId: string) => {
  if (!sessionId || sessionId === info.sessionId) return;
  info = { ...info, sessionId };
  persist();
  notify();
};

/**
 * Inspects a raw incoming message and updates session state if it carries a
 * sessionId. `botId`/`userId` scope the AsyncStorage key.
 */
export function captureSessionFromMessage(
  message: any,
  botId?: string,
  userId?: string,
): void {
  if (!message || typeof message !== 'object') return;
  storageKey = buildStorageKey(botId, userId);

  switch (message.type) {
    case 'Bot_Active': {
      const recent = message.recentSessionInfo;
      if (recent?.sessionId) {
        info = {
          ...info,
          recentSessionId: recent.sessionId,
          recentIsActive: !!recent.isActive,
        };
        persist();
        if (recent.isActive === true) {
          setCurrentSessionId(recent.sessionId);
        }
      }
      break;
    }
    case 'Session_Start':
    case 'bot_response': {
      if (typeof message.sessionId === 'string') {
        setCurrentSessionId(message.sessionId);
      }
      break;
    }
    default:
      break;
  }
}

/** Current conversation sessionId, if one has been received. */
export function getSessionId(): string | undefined {
  return info.sessionId;
}

/** Current sessionId plus the last `Bot_Active` recent session details. */
export function getSessionInfo(): SessionInfo {
  return { ...info };
}

/**
 * Reads the persisted session info for a bot + user, e.g. after an app restart
 * before the socket has connected.
 */
export async function getStoredSessionInfo(
  botId?: string,
  userId?: string,
): Promise<SessionInfo | undefined> {
  try {
    const raw = await AsyncStorage.getItem(buildStorageKey(botId, userId));
    return raw ? (JSON.parse(raw) as SessionInfo) : undefined;
  } catch (e) {
    return undefined;
  }
}

/** Subscribes to sessionId changes. Returns an unsubscribe function. */
export function onSessionIdChange(listener: SessionIdListener): () => void {
  if (typeof listener === 'function') {
    listeners.add(listener);
  }
  return () => {
    listeners.delete(listener);
  };
}

/** Clears in-memory and persisted session info (start new chat / logout). */
export function clearSessionId(): void {
  const hadSession = !!info.sessionId;
  if (storageKey) {
    AsyncStorage.removeItem(storageKey).catch(() => {});
  }
  info = {};
  storageKey = undefined;
  if (hadSession) notify();
}
