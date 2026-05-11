// render.js — Renderizado del DOM principal

import { toKey, keyOffset, currentWeekKeys, weekdayMon, humanDate, habitApplies } from './date.js';
import { currentStreak } from './streaks.js';

const TODAY     = toKey();
const TODAY_DOW = weekdayMon();
const WEEK_KEYS = currentWeekKeys();
const DAY_ABBR  = ['L','M','X','J','V','S','D'];
const CIRCUMFERENCE = 2 * Math.PI * 34; // r=34

// ── Sidebar date ───────────────────────────────────────
export function renderDate() {
  const el = document.getElementById('sidebarDate');
  if (el) el.textContent = humanDate();
}

// ── Progress ring ──────────────────────────────────────
export function renderRing(done, total) {
  const ring  = document.getElementById('ringFill');
  const label = document.getElementById('ringLabel');
  const text  = document.getElementById('progressText');
  if (!ring) return;

  const pct    = total === 0 ? 0 : done / total;
  const offset = CIRCUMFERENCE * (1 - pct);
  ring.style.strokeDashoffset = offset;
  if (label) label.textContent = `${done}/${total}`;

  if (text) {
    if (total === 0)       text.textContent = 'Agrega hábitos 🌱';
    else if (pct === 0)    text.textContent = 'Empieza tu día ✨';
    else if (pct < 0.5)    text.textContent = '¡Buen comienzo! 💪';
    else if (pct < 1)      text.textContent = '¡Casi lo logras! 🔥';
    else                   text.textContent = '¡Día completado! 🎉';
  }
}

// ── Streak summary in sidebar ──────────────────────────
export function renderStreakSummary(habits, logs) {
  const wrap = document.getElementById('streakSummary');
  if (!wrap) return;

  const streaks = habits
    .map(h => ({ ...h, streak: currentStreak(h, logs) }))
    .filter(h => h.streak >= 2)
    .sort((a, b) => b.streak - a.streak)
    .slice(0, 4);

  if (streaks.length === 0) { wrap.innerHTML = ''; return; }

  wrap.innerHTML = streaks.map(h => `
    <div class="streak-card">
      <span class="streak-card__emoji">${h.emoji}</span>
      <span class="streak-card__name">${h.name}</span>
      <span class="streak-card__badge">🔥 ${h.streak}</span>
    </div>
  `).join('');
}

// ── Habit list ─────────────────────────────────────────
export function renderHabits(habits, logs) {
  const list   = document.getElementById('habitsList');
  const empty  = document.getElementById('emptyState');
  if (!list) return;

  const todayLog = logs[TODAY] || [];
  const applicable = habits.filter(h => habitApplies(h));

  if (applicable.length === 0) {
    list.innerHTML = '';
    empty?.classList.remove('hidden');
    return;
  }
  empty?.classList.add('hidden');

  list.innerHTML = applicable.map(h => {
    const done   = todayLog.includes(h.id);
    const streak = currentStreak(h, logs);

    // Mini week dots
    const dots = WEEK_KEYS.map((key, i) => {
      const dayDone = (logs[key] || []).includes(h.id);
      const isToday = i === TODAY_DOW;
      return `<span class="week-dot ${dayDone ? 'done' : ''} ${isToday ? 'today' : ''}"
                style="${dayDone ? `background:${h.color}` : ''}"></span>`;
    }).join('');

    return `
      <div class="habit-card ${done ? 'done' : ''}" data-id="${h.id}">
        <div class="habit-card__icon" style="background:${h.color}22">
          ${h.emoji}
        </div>
        <div class="habit-card__info">
          <p class="habit-card__name">${h.name}</p>
          <div style="display:flex;align-items:center;gap:.75rem;margin-top:4px">
            <div class="habit-card__dots">${dots}</div>
            ${streak >= 2 ? `<span style="font-size:.7rem;color:#f59e0b;font-weight:700">🔥 ${streak}</span>` : ''}
          </div>
        </div>
        <div class="habit-card__actions">
          <button class="habit-action-btn" data-action="edit" data-id="${h.id}" title="Editar">✏️</button>
          <button class="habit-action-btn delete" data-action="delete" data-id="${h.id}" title="Eliminar">✕</button>
        </div>
        <button class="check-btn ${done ? 'checked' : ''}"
          style="${done ? `background:${h.color};border-color:${h.color}` : ''}"
          data-action="toggle" data-id="${h.id}">
          ${done ? '✓' : ''}
        </button>
      </div>`;
  }).join('');
}

// ── Avatar emoji (most-streaked habit) ────────────────
export function renderAvatar(habits, logs) {
  const el = document.getElementById('avatarEmoji');
  if (!el) return;
  const top = habits
    .map(h => ({ emoji: h.emoji, streak: currentStreak(h, logs) }))
    .sort((a, b) => b.streak - a.streak)[0];
  if (top) el.textContent = top.emoji;
}
