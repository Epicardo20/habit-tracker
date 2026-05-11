// streaks.js — Cálculo de rachas consecutivas

import { toKey, habitApplies } from './date.js';

/**
 * Racha actual de un hábito (días seguidos hacia atrás desde hoy).
 */
export function currentStreak(habit, logs) {
  let streak = 0;
  const d = new Date();
  while (true) {
    const key = toKey(d);
    if (!habitApplies(habit, d)) { d.setDate(d.getDate() - 1); continue; }
    if ((logs[key] || []).includes(habit.id)) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

/**
 * Mejor racha histórica de un hábito.
 */
export function bestStreak(habit, logs) {
  const keys = Object.keys(logs).sort();
  let best = 0, current = 0;
  keys.forEach(key => {
    const d = new Date(key + 'T12:00:00');
    if (!habitApplies(habit, d)) return;
    if ((logs[key] || []).includes(habit.id)) {
      current++;
      if (current > best) best = current;
    } else {
      current = 0;
    }
  });
  return best;
}

/**
 * Porcentaje de cumplimiento en los últimos N días.
 */
export function completionRate(habit, logs, days = 7) {
  let applicable = 0, done = 0;
  for (let i = 0; i < days; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    if (!habitApplies(habit, d)) continue;
    applicable++;
    if ((logs[toKey(d)] || []).includes(habit.id)) done++;
  }
  return applicable === 0 ? 0 : Math.round((done / applicable) * 100);
}
