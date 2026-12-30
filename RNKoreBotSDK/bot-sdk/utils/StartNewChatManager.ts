import KoreBotClient from 'rn-kore-bot-socket-lib-v79';
import {sanitizeHtmlToPlainText} from './helpers';

type StartNewChatListener = (visible: boolean) => void;

/**
 * Controls the "Start a new chat" footer that replaces the input box.
 * Internal to the SDK (not exported): call showStartNewChat() from a template /
 * bot-response handler to block typing and offer the user a fresh conversation.
 * Showing the footer disconnects the WebSocket; KoreChat.startNewChat() opens a
 * new session. KoreChat subscribes and renders the footer while it is visible.
 */
class StartNewChatManager {
  private static instance: StartNewChatManager;
  private listeners: Set<StartNewChatListener> = new Set();
  private visible: boolean = false;

  private constructor() {}

  public static getInstance(): StartNewChatManager {
    if (!StartNewChatManager.instance) {
      StartNewChatManager.instance = new StartNewChatManager();
    }
    return StartNewChatManager.instance;
  }

  public setVisible(visible: boolean): void {
    if (this.visible === visible) {
      return;
    }
    this.visible = visible;
    this.listeners.forEach(listener => {
      try {
        listener(visible);
      } catch (e) {
        console.warn('StartNewChat listener error:', e);
      }
    });
  }

  public isVisible(): boolean {
    return this.visible;
  }

  public subscribe(listener: StartNewChatListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
}

/**
 * Replace the input box with the "Start a new chat" footer and disconnect the
 * WebSocket (clean manual close, so the socket lib does not auto-reconnect).
 */
export const showStartNewChat = (): void => {
  const manager = StartNewChatManager.getInstance();
  if (manager.isVisible()) {
    return;
  }
  manager.setVisible(true);
  try {
    KoreBotClient.getInstance()?.disconnect?.();
  } catch (e) {
    console.warn('StartNewChat disconnect error:', e);
  }
};

/** Remove the "Start a new chat" footer and show the input box again. */
export const hideStartNewChat = (): void => {
  StartNewChatManager.getInstance().setVisible(false);
};

export const isStartNewChatVisible = (): boolean =>
  StartNewChatManager.getInstance().isVisible();

/**
 * TODO: REPLACE these example values with the exact bot_response texts that
 * should end the conversation and show the "Start a new chat" footer.
 * Comparison ignores case, HTML tags, extra/leading/trailing whitespace and a
 * full stop at the end,
 * and must match the whole message (not a substring).
 */
export const START_NEW_CHAT_TRIGGER_TEXTS: string[] = [
  'This conversation has ended.',
  'Your session has expired.',
  'Thank you for chatting with us.',
];

const normalizeTriggerText = (value: any): string =>
  sanitizeHtmlToPlainText(value ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[\s.]+$/, '')
    .toLowerCase();

const NORMALIZED_TRIGGER_TEXTS = new Set(
  START_NEW_CHAT_TRIGGER_TEXTS.map(normalizeTriggerText).filter(Boolean),
);

const parseMaybeJson = (value: any): any => {
  if (typeof value !== 'string') {
    return value;
  }
  try {
    return JSON.parse(value);
  } catch (e) {
    return value;
  }
};

/** Plain text of a bot_response message (component.payload[.payload].text or cInfo.body). */
const getBotResponseText = (data: any): string => {
  const msg = Array.isArray(data?.message) ? data.message[0] : data?.message;
  const compPayload = parseMaybeJson(msg?.component?.payload);
  if (typeof compPayload === 'string') {
    return compPayload;
  }
  const innerPayload = parseMaybeJson(compPayload?.payload);
  if (typeof innerPayload === 'string') {
    return innerPayload;
  }
  return (
    innerPayload?.text ??
    compPayload?.text ??
    msg?.cInfo?.body ??
    msg?.cInfo?.text ??
    ''
  );
};

/**
 * True if a live bot_response message's text equals one of
 * START_NEW_CHAT_TRIGGER_TEXTS.
 */
export const isStartNewChatTextMessage = (data: any): boolean => {
  if (!data || data?.type !== 'bot_response') {
    return false;
  }
  const text = normalizeTriggerText(getBotResponseText(data));
  return !!text && NORMALIZED_TRIGGER_TEXTS.has(text);
};

export default StartNewChatManager;
