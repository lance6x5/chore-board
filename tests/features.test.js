import { describe, it, expect } from 'vitest';
import { emptyState, validateState } from '../src/lib/data.js';
import * as A from '../src/lib/actions.js';
import { badgeCounts, badgeLevel } from '../src/lib/points.js';
import { STARTER_CHORES, addStarter, availableStarters } from '../src/lib/starters.js';
import { SEEN_KEY, loadSeen, saveSeen, unseenApprovals } from '../src/lib/stickers.js';

const DAY = '2026-12-07';

function family() {
  let s = emptyState();
  s = A.addKid(s, { name: 'Ava', avatar: '🦊', color: '#E8590C' });
  s = A.addKid(s, { name: 'Leo', avatar: '🦖', color: '#2F9E44' });
  return s;
}

function approve(s, choreId, kidId, date) {
  let next = A.markDone(s, choreId, kidId, date);
  const c = next.completions[next.completions.length - 1];
  next = A.reviewCompletion(next, c.id, true);
  return next;
}

describe('badge sash', () => {
  it('counts approved chores per kid, most earned first, skipping deleted chores', () => {
    let s = family();
    const [ava, leo] = s.kids;
    s = A.saveChore(s, { name: 'Bed', icon: '🛏️', points: 5, kidIds: [ava.id, leo.id], frequency: 'daily' });
    s = A.saveChore(s, { name: 'Dog', icon: '🐶', points: 5, kidIds: [ava.id], frequency: 'daily' });
    s = A.saveChore(s, { name: 'Gone', points: 1, kidIds: [ava.id], frequency: 'daily' });
    const [bed, dog, gone] = s.chores;
    for (let d = 1; d <= 6; d++) s = approve(s, bed.id, ava.id, `2026-12-0${d}`);
    s = approve(s, dog.id, ava.id, DAY);
    s = approve(s, gone.id, ava.id, DAY);
    s = approve(s, bed.id, leo.id, DAY);
    s = A.markDone(s, dog.id, ava.id, '2026-12-08'); // pending: not counted
    s = A.removeChore(s, gone.id);

    const sash = badgeCounts(s, ava.id);
    expect(sash.map((b) => [b.chore.name, b.count, b.level])).toEqual([
      ['Bed', 6, 'bronze'],
      ['Dog', 1, 'felt'],
    ]);
    expect(badgeCounts(s, leo.id)).toHaveLength(1);
  });

  it('assigns ring levels at 1, 5, 10 and 25', () => {
    expect(badgeLevel(0)).toBeNull();
    expect(badgeLevel(1)).toBe('felt');
    expect(badgeLevel(5)).toBe('bronze');
    expect(badgeLevel(10)).toBe('silver');
    expect(badgeLevel(25)).toBe('gold');
  });
});

describe('starter chores', () => {
  it('adds a starter for every kid and hides it once added', () => {
    let s = family();
    const starter = STARTER_CHORES[0];
    expect(availableStarters(s)).toHaveLength(STARTER_CHORES.length);
    s = addStarter(s, starter);
    expect(s.chores).toHaveLength(1);
    expect(s.chores[0].kidIds).toEqual(s.kids.map((k) => k.id));
    expect(s.chores[0].icon).toBe(starter.icon);
    expect(availableStarters(s).some((x) => x.name === starter.name)).toBe(false);
    // adding twice is a no-op
    expect(addStarter(s, starter)).toBe(s);
  });

  it('matches existing chores by name, ignoring case', () => {
    let s = family();
    s = A.saveChore(s, { name: 'make your BED', points: 1, kidIds: [], frequency: 'daily' });
    expect(availableStarters(s).some((x) => x.name === 'Make your bed')).toBe(false);
  });

  it('every starter survives a backup round trip', () => {
    let s = family();
    for (const st of STARTER_CHORES) s = addStarter(s, st);
    const back = validateState(JSON.parse(JSON.stringify(s)));
    expect(back.ok).toBe(true);
    expect(back.state.chores).toHaveLength(STARTER_CHORES.length);
  });
});

describe('gold star press-on memory', () => {
  function memory() {
    const m = new Map();
    return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) };
  }

  it('reports approvals the kid has not seen, then remembers them', () => {
    const store = memory();
    const items = [
      { status: 'approved', completion: { id: 'a' } },
      { status: 'pending', completion: { id: 'b' } },
      { status: 'todo', completion: null },
    ];
    const seen = loadSeen(store);
    expect(unseenApprovals(items, seen)).toEqual(['a']);
    seen.add('a');
    saveSeen(seen, store);
    expect(JSON.parse(store.getItem(SEEN_KEY))).toEqual(['a']);
    expect(unseenApprovals(items, loadSeen(store))).toEqual([]);
  });

  it('copes with blocked or corrupt storage', () => {
    const blocked = { getItem: () => { throw new Error('denied'); }, setItem: () => { throw new Error('denied'); } };
    expect(loadSeen(blocked).size).toBe(0);
    saveSeen(new Set(['x']), blocked);
    const junk = { getItem: () => '{not json', setItem: () => {} };
    expect(loadSeen(junk).size).toBe(0);
  });
});
