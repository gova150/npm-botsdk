/**
 * Wraps a tap handler, timer callback or host app callback. An uncaught error
 * there closes the host app in a release build, so log it instead.
 */
export function guard<T extends (...args: any[]) => any>(
  label: string,
  fn: T,
): T {
  return ((...args: any[]) => {
    try {
      return fn(...args);
    } catch (error: any) {
      // Log only the reason: the arguments can contain user data.
      console.warn(`${label} failed:`, error?.message || error);
      return undefined;
    }
  }) as T;
}

/** Text for a bot value that should be a string but can be anything. */
export function toText(value: any): string {
  if (typeof value === 'string') {
    return value.trim();
  }
  return typeof value === 'number' ? String(value) : '';
}
