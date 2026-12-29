import { Linking } from 'react-native';

const WWW_URL_PATTERN = /^www\./i;

export type ExternalLinkClickHandler = (url: string, item?: any) => void;

let activeExternalLinkHandler: ExternalLinkClickHandler | null = null;
let activeLinkAlertHandler: ExternalLinkClickHandler | null = null;

/** Registers the KoreChat callback that shows the "leaving the app" drawer. */
export function registerLinkAlertHandler(
  handler: ExternalLinkClickHandler,
): void {
  activeLinkAlertHandler = handler;
}

/** Clears the drawer callback if it is still the registered one. */
export function unregisterLinkAlertHandler(
  handler: ExternalLinkClickHandler,
): void {
  if (activeLinkAlertHandler === handler) {
    activeLinkAlertHandler = null;
  }
}

/** True for web links flagged with `alert=y` (case-insensitive). */
export function isAlertLink(url: string): boolean {
  return /^https?:\/\//i.test(url) && /[?&]alert=y(?=&|#|$)/i.test(url);
}

/** Removes the `alert=y` flag, keeping any other query params. */
export function stripAlertParam(url: string): string {
  return url.replace(
    /([?&])alert=y(&|(?=#|$))/i,
    (_match, prefix, next) => (next ? prefix : ''),
  );
}

/** Full URL for display, without a trailing slash. */
export function getDisplayUrl(url: string): string {
  return (url || '').replace(/\/$/, '');
}

/** e.g. "https://www.google.com/?alert=y" -> "google.com" */
export function getDisplayDomain(url: string): string {
  return (url || '')
    .replace(/^https?:\/\//i, '')
    .split(/[/?#\\]/)[0]
    .replace(/^.*@/, '')
    .replace(/:\d+$/, '')
    .replace(/^www\./i, '')
    .toLowerCase();
}

/**
 * Registers the active KoreChat `onExternalLinkClick` callback.
 * When registered, external URL clicks are delegated to the host app
 * instead of opening automatically via `Linking.openURL`.
 */
export function registerExternalLinkHandler(
  handler: ExternalLinkClickHandler | null,
): void {
  activeExternalLinkHandler = handler;
}

/**
 * Clears the registered external link callback if it matches the provided reference
 * (or unconditionally if no handler is passed).
 */
export function unregisterExternalLinkHandler(
  handler?: ExternalLinkClickHandler | null,
): void {
  if (!handler || activeExternalLinkHandler === handler) {
    activeExternalLinkHandler = null;
  }
}

/**
 * Normalizes a raw URL or markdown link string into a full URL string.
 */
export function normalizeExternalUrl(rawUrl: string): string {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return '';
  }
  let targetUrl = rawUrl.trim();
  const markdownMatch = targetUrl.match(/\[([^\]]+)\]\(([^)]+)\)/);
  if (markdownMatch && markdownMatch[2]) {
    targetUrl = markdownMatch[2].trim();
  }
  if (!targetUrl) {
    return '';
  }
  if (WWW_URL_PATTERN.test(targetUrl)) {
    targetUrl = `https://${targetUrl}`;
  } else if (
    !targetUrl.startsWith('http://') &&
    !targetUrl.startsWith('https://') &&
    !targetUrl.includes('://') &&
    !targetUrl.startsWith('mailto:') &&
    !targetUrl.startsWith('tel:')
  ) {
    targetUrl = `https://${targetUrl}`;
  }
  return targetUrl;
}

/**
 * Handles an external URL click inside the chatbot. Links flagged with
 * `alert=y` show the confirmation drawer first; others open right away.
 */
export function handleExternalLinkPress(
  rawUrl: string,
  item?: Record<string, any>,
): boolean {
  const targetUrl = normalizeExternalUrl(rawUrl);
  if (!targetUrl) {
    return false;
  }

  if (activeLinkAlertHandler && isAlertLink(targetUrl)) {
    activeLinkAlertHandler(stripAlertParam(targetUrl), item);
    return true;
  }

  return openExternalLink(targetUrl, item);
}

/**
 * Opens a normalized external URL:
 * - If `onExternalLinkClick` is registered on `<KoreChat />`, invokes it with
 *   the full URL and stops default `Linking.openURL` handling.
 * - Otherwise, opens the URL directly via `Linking.openURL`.
 */
export function openExternalLink(
  targetUrl: string,
  item?: Record<string, any>,
): boolean {
  if (activeExternalLinkHandler) {
    try {
      activeExternalLinkHandler(targetUrl, {
        ...(item && typeof item === 'object' ? item : {}),
        url: targetUrl,
      });
    } catch (err) {
      console.warn('onExternalLinkClick callback error:', err);
    }
    return true;
  }

  Linking.canOpenURL(targetUrl)
    .then(supported => {
      if (supported) {
        Linking.openURL(targetUrl).catch(err => {
          console.warn('Cannot open URL:', targetUrl, err);
        });
      } else {
        // On Android 11+ (API 30+), canOpenURL may return false if <queries>
        // is not declared in AndroidManifest.xml, but openURL still opens the default browser.
        Linking.openURL(targetUrl).catch(err => {
          console.warn('Cannot open URL via fallback:', targetUrl, err);
        });
      }
    })
    .catch(() => {
      Linking.openURL(targetUrl).catch(openErr => {
        console.warn('Cannot open URL:', targetUrl, openErr);
      });
    });

  return true;
}

