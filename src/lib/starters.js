// Starter chores a parent can add in one tap. Icons use the same stored values as
// the chore icon picker, so they show up as the matching badge.
import { saveChore } from './actions.js';

export const STARTER_CHORES = [
  { name: 'Make your bed', icon: '🛏️', points: 5, frequency: 'daily' },
  { name: 'Brush teeth', icon: '🦷', points: 2, frequency: 'daily' },
  { name: 'Tidy your toys', icon: '🧸', points: 3, frequency: 'daily' },
  { name: 'Set the table', icon: '🍽️', points: 5, frequency: 'daily' },
  { name: 'Feed the pet', icon: '🐶', points: 5, frequency: 'daily' },
  { name: 'Pack your school bag', icon: '🎒', points: 3, frequency: 'weekdays', weekdays: [1, 2, 3, 4, 5] },
  { name: 'Read for 20 minutes', icon: '📚', points: 5, frequency: 'daily' },
  { name: 'Water the plants', icon: '🪴', points: 4, frequency: 'weekly' },
  { name: 'Put laundry away', icon: '🧺', points: 5, frequency: 'weekly' },
  { name: 'Take out the bins', icon: '🗑️', points: 5, frequency: 'weekly' },
  { name: 'Sweep the floor', icon: '🧹', points: 8, frequency: 'weekly' },
  { name: 'Wash the dishes', icon: '🧽', points: 6, frequency: 'daily' },
];

const norm = (s) => String(s || '').trim().toLowerCase();

/** Starters whose name isn't already used by one of the family's chores. */
export function availableStarters(state) {
  const taken = new Set(state.chores.map((c) => norm(c.name)));
  return STARTER_CHORES.filter((s) => !taken.has(norm(s.name)));
}

/** Add a starter chore, assigned to every kid. Returns the new state (unchanged if already added). */
export function addStarter(state, starter) {
  if (state.chores.some((c) => norm(c.name) === norm(starter.name))) return state;
  return saveChore(state, {
    name: starter.name,
    icon: starter.icon,
    points: starter.points,
    frequency: starter.frequency,
    weekdays: starter.weekdays || [],
    kidIds: state.kids.map((k) => k.id),
  });
}
