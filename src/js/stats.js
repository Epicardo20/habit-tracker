// stats.js — Vista de estadísticas semanales

import { currentWeekKeys, toKey, weekdayMon, habitApplies } from './date.js';
import { currentStreak, bestStreak, completionRate }         from './streaks.js';

const DAY_ABBR = ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
const TODAY_DOW = weekdayMon();

export function renderStats(habits, logs) {
  renderWeekGrid(habits, logs);
  renderStatCards(habits, logs);
}

function renderWeekGrid(habits, logs) {
  const grid = document.getElementById('weekGrid');
  if (!grid) return;

  const weekKeys = currentWeekKeys();
  const today    = toKey();

  grid.innerHTML = weekKeys.map((key, i) => {
    const dayLog     = logs[key] || [];
    const applicable = habits.filter(h => {
      const d = new Date(key + 'T12:00:00');
      return habitApplies(h, d);
    });
    const total  = applicable.length;
    const done   = dayLog.filter(id => applicable.some(h => h.id === id)).length;
    const pct    = total === 0 ? 0 : (done / total) * 100;
    const isToday = key === today;

    // Color interpolation: grey → green
    const fillColor = pct === 0 ? '#e2ded6' : `hsl(${140 + (1 - pct / 100) * 0}, ${60}%, ${45 + (pct / 100) * 15}%)`;

    return `
      <div class="week-col ${isToday ? 'today' : ''}">
        <span class="week-col__day">${DAY_ABBR[i]}</span>
        <span class="week-col__score mono">${done}/${total}</span>
        <div class="week-col__bar">
          <div class="week-col__fill" style="height:${Math.max(pct, 4)}%;background:${fillColor}"></div>
        </div>
        <span class="week-col__label">${Math.round(pct)}%</span>
      </div>`;
  }).join('');
}

function renderStatCards(habits, logs) {
  const wrap = document.getElementById('statsCards');
  if (!wrap) return;

  // Global weekly completion
  const weekKeys   = currentWeekKeys();
  let weekDone = 0, weekPossible = 0;
  weekKeys.forEach(key => {
    const d = new Date(key + 'T12:00:00');
    const applicable = habits.filter(h => habitApplies(h, d));
    weekPossible += applicable.length;
    weekDone     += (logs[key] || []).filter(id => applicable.some(h => h.id === id)).length;
  });
  const weekPct = weekPossible === 0 ? 0 : Math.round((weekDone / weekPossible) * 100);

  // Best current streak across all habits
  const topStreak = habits.reduce((best, h) => Math.max(best, currentStreak(h, logs)), 0);
  const bestEver  = habits.reduce((best, h) => Math.max(best, bestStreak(h, logs)), 0);

  // Total logs
  const totalChecks = Object.values(logs).reduce((sum, arr) => sum + arr.length, 0);

  wrap.innerHTML = [
    { label: 'Cumplimiento semanal', value: `${weekPct}%`,     sub: `${weekDone} de ${weekPossible} completados` },
    { label: 'Racha actual más larga', value: `${topStreak}d`, sub: 'días consecutivos activos' },
    { label: 'Mejor racha histórica',  value: `${bestEver}d`,  sub: 'en cualquier hábito' },
    { label: 'Total marcados',         value: totalChecks,      sub: 'desde que empezaste' },
  ].map(s => `
    <div class="stat-card">
      <p class="stat-card__label">${s.label}</p>
      <p class="stat-card__value mono">${s.value}</p>
      <p class="stat-card__sub">${s.sub}</p>
    </div>`
  ).join('');
}
