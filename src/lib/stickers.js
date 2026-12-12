// Remembers which approved chores a kid has already seen on their board, so new
// gold stars can press on with a little animation the first time they appear.
// This is display state only (not part of the backup); losing it is harmless.

export const SEEN_KEY = 'chore-champs-seen-stickers';
const MAX_SEEN = 300;

export function loadSeen(storage = globalThis.localStorage) {
  try {
    const list = JSON.parse(storage?.getItem(SEEN_KEY) || '[]');
    return new Set(Array.isArray(list) ? list.map(String) : []);
  } catch {
    return new Set();
  }
}

export function saveSeen(seen, storage = globalThis.localStorage) {
  try {
    storage?.setItem(SEEN_KEY, JSON.stringify([...seen].slice(-MAX_SEEN)));
  } catch {
    /* storage blocked: stars simply won't animate */
  }
}

/** IDs of approved completions on the board that the kid hasn't seen yet. */
export function unseenApprovals(items, seen) {
  return items
    .filter((i) => i.status === 'approved' && i.completion && !seen.has(i.completion.id))
    .map((i) => i.completion.id);
}
