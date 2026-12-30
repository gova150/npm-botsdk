import {processColor} from 'react-native';

const COLOR_KEY =
  /(^|_)colou?r$|^(bgColor|textColor|borderColor|primary|secondary|primary_text|secondary_text)$/;

/**
 * Removes colors that React Native can't use (e.g. a number or a misspelled
 * name) from a branding theme, so the default colors are used instead.
 */
export function sanitizeTheme<T>(theme: T): T {
  if (!theme || typeof theme !== 'object') {
    return theme;
  }
  if (Array.isArray(theme)) {
    return theme.map(sanitizeTheme) as any;
  }
  const result: any = {};
  Object.entries(theme as any).forEach(([key, value]: [string, any]) => {
    if (!COLOR_KEY.test(key) || value == null || value === '') {
      result[key] = sanitizeTheme(value);
      return;
    }
    const color = typeof value === 'string' ? value.trim() : undefined;
    if (color && processColor(color) != null) {
      result[key] = color;
    }
  });
  return result;
}
