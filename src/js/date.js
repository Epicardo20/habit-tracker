// date.js — Utilidades de fecha

/** YYYY-MM-DD de cualquier Date */
export function toKey(date = new Date()) {
  return date.toISOString().split('T')[0];
}

/** Offset en días respecto a hoy (0 = hoy, -1 = ayer…) */
export function keyOffset(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return toKey(d);
}

/** Día de semana ajustado (0 = Lun … 6 = Dom) */
export function weekdayMon(date = new Date()) {
  return (date.getDay() + 6) % 7;
}

/** Claves de los 7 días de la semana actual (Lun…Dom) */
export function currentWeekKeys() {
  const today = new Date();
  const dow   = weekdayMon(today);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - dow + i);
    return toKey(d);
  });
}

/** ¿Un hábito aplica en una fecha dada? */
export function habitApplies(habit, date = new Date()) {
  const dow = date.getDay(); // 0 Sun … 6 Sat
  if (habit.freq === 'daily')    return true;
  if (habit.freq === 'weekdays') return dow >= 1 && dow <= 5;
  if (habit.freq === 'weekends') return dow === 0 || dow === 6;
  return true;
}

/** Fecha legible en español */
export function humanDate(date = new Date()) {
  return date.toLocaleDateString('es-MX', {
    weekday: 'long', day: 'numeric', month: 'long',
  });
}
