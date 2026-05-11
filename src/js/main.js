// main.js — Orquestador principal del Habit Tracker

import { loadState, saveState }                    from './storage.js';
import { toKey, habitApplies }                     from './date.js';
import { renderDate, renderRing, renderHabits,
         renderStreakSummary, renderAvatar }        from './render.js';
import { renderStats }                             from './stats.js';
import { openModal, closeModal, initModalEvents }  from './modal.js';

// ── State ──────────────────────────────────────────────
let state = loadState();
const TODAY = toKey();

// ── Full re-render ─────────────────────────────────────
function refresh() {
  const todayLog   = state.logs[TODAY] || [];
  const applicable = state.habits.filter(h => habitApplies(h));
  const done       = todayLog.filter(id => applicable.some(h => h.id === id)).length;

  renderDate();
  renderRing(done, applicable.length);
  renderHabits(state.habits, state.logs);
  renderStreakSummary(state.habits, state.logs);
  renderAvatar(state.habits, state.logs);

  const statsVisible = !document.getElementById('viewStats')?.classList.contains('hidden');
  if (statsVisible) renderStats(state.habits, state.logs);
}

// ── Toggle habit ───────────────────────────────────────
function toggleHabit(id) {
  if (!state.logs[TODAY]) state.logs[TODAY] = [];
  const idx = state.logs[TODAY].indexOf(id);
  if (idx === -1) state.logs[TODAY].push(id);
  else            state.logs[TODAY].splice(idx, 1);
  saveState(state);
  refresh();
}

// ── Save habit (add or edit) ───────────────────────────
function saveHabit(habit) {
  const idx = state.habits.findIndex(h => h.id === habit.id);
  if (idx !== -1) state.habits[idx] = habit;
  else            state.habits.push(habit);
  saveState(state);
  refresh();
}

// ── Delete habit ───────────────────────────────────────
function deleteHabit(id) {
  state.habits = state.habits.filter(h => h.id !== id);
  // Remove from all logs
  Object.keys(state.logs).forEach(key => {
    state.logs[key] = state.logs[key].filter(x => x !== id);
  });
  saveState(state);
  refresh();
}

// ── List click delegation ──────────────────────────────
function onListClick(e) {
  const el  = e.target.closest('[data-action]');
  if (!el) return;
  const id     = Number(el.dataset.id);
  const action = el.dataset.action;

  if (action === 'toggle') {
    el.classList.add('anim-pop');
    setTimeout(() => el.classList.remove('anim-pop'), 300);
    toggleHabit(id);
  }
  if (action === 'edit') {
    const habit = state.habits.find(h => h.id === id);
    if (habit) openModal(habit, saveHabit);
  }
  if (action === 'delete') {
    if (confirm(`¿Eliminar "${state.habits.find(h=>h.id===id)?.name}"?`)) {
      deleteHabit(id);
    }
  }
}

// ── Navigation ─────────────────────────────────────────
function switchView(view) {
  document.getElementById('viewToday')?.classList.toggle('hidden', view !== 'today');
  document.getElementById('viewStats')?.classList.toggle('hidden', view !== 'stats');
  document.querySelectorAll('.nav-btn').forEach(btn =>
    btn.classList.toggle('active', btn.dataset.view === view)
  );
  if (view === 'stats') renderStats(state.habits, state.logs);
}

// ── Seed demo logs ─────────────────────────────────────
function seedDemoLogs() {
  if (Object.keys(state.logs).length > 0) return;
  const ids = state.habits.map(h => h.id);
  for (let i = 6; i >= 1; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const key = toKey(d);
    state.logs[key] = i > 3 ? [...ids] : ids.slice(0, 2);
  }
  saveState(state);
}

// ── Init ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  seedDemoLogs();
  refresh();
  initModalEvents();

  document.getElementById('habitsList')?.addEventListener('click', onListClick);
  document.getElementById('btnAdd')?.addEventListener('click', () => openModal(null, saveHabit));
  document.getElementById('navToday')?.addEventListener('click', () => switchView('today'));
  document.getElementById('navStats')?.addEventListener('click', () => switchView('stats'));
});
