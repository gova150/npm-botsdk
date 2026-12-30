// Cached, because some templates use a list's identity as its id.
const cleanedLists = new WeakMap<any[], any[]>();

/** Removes null entries from a payload's lists; templates expect real items. */
export function dropEmptyListItems(payload: any): any {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return payload;
  }
  let result = payload;
  Object.keys(payload).forEach(key => {
    const list = payload[key];
    if (!Array.isArray(list) || !list.some(item => item == null)) {
      return;
    }
    let cleaned = cleanedLists.get(list);
    if (!cleaned) {
      cleaned = list.filter(item => item != null);
      cleanedLists.set(list, cleaned);
    }
    if (result === payload) {
      result = {...payload};
    }
    result[key] = cleaned;
  });
  return result;
}
