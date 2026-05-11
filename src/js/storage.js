// storage.js — Capa de persistencia con localStorage

const KEY = 'habittracker_v3';

const DEFAULT_STATE = {
  habits: [
    { id: 1, name: 'Beber 2L de agua', emoji: '💧', color: '#3b82f6', freq: 'daily' },
    { id: 2, name: 'Leer 20 minutos',  emoji: '📚', color: '#10b981', freq: 'daily' },
    { id: 3, name: 'Ejercicio',         emoji: '🏃', color: '#f59e0b', freq: 'weekdays' },
  ],
  logs: {}, // { 'YYYY-MM-DD': [id, id, ...] }
};

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return JSON.parse(raw);
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('localStorage not available:', e);
  }
}

export function clearState() {
  localStorage.removeItem(KEY);
}
