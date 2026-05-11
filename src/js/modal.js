// modal.js — Lógica del modal de agregar/editar hábito

const EMOJIS  = ['💧','📚','🏃','🧘','💊','🎸','🥗','😴','💻','✍️','🌿','🎯','🏋️','🚴','🧹'];
const COLORS  = ['#3b82f6','#10b981','#f59e0b','#8b5cf6','#ef4444','#ec4899','#14b8a6','#f97316'];

let selectedEmoji = '💧';
let selectedColor = '#3b82f6';
let selectedFreq  = 'daily';
let editingId     = null;
let onSaveCb      = null;

// ── Open ───────────────────────────────────────────────
export function openModal(habit = null, onSave) {
  editingId = habit ? habit.id : null;
  onSaveCb  = onSave;

  selectedEmoji = habit?.emoji  || '💧';
  selectedColor = habit?.color  || '#3b82f6';
  selectedFreq  = habit?.freq   || 'daily';

  document.getElementById('modalTitle').textContent = habit ? 'Editar hábito' : 'Nuevo hábito';
  document.getElementById('inputName').value = habit?.name || '';

  renderEmojiPicker();
  renderColorPicker();
  renderFreqOptions();

  document.getElementById('modalOverlay').classList.remove('hidden');
  document.getElementById('inputName').focus();
}

// ── Close ──────────────────────────────────────────────
export function closeModal() {
  document.getElementById('modalOverlay').classList.add('hidden');
  editingId = null;
}

// ── Emoji picker ───────────────────────────────────────
function renderEmojiPicker() {
  const wrap = document.getElementById('emojiPicker');
  if (!wrap) return;
  wrap.innerHTML = EMOJIS.map(e => `
    <span class="emoji-opt ${e === selectedEmoji ? 'selected' : ''}" data-emoji="${e}">${e}</span>
  `).join('');
  wrap.addEventListener('click', e => {
    const opt = e.target.closest('.emoji-opt');
    if (!opt) return;
    selectedEmoji = opt.dataset.emoji;
    wrap.querySelectorAll('.emoji-opt').forEach(o => o.classList.toggle('selected', o === opt));
  });
}

// ── Color picker ───────────────────────────────────────
function renderColorPicker() {
  const wrap = document.getElementById('colorPicker');
  if (!wrap) return;
  wrap.innerHTML = COLORS.map(c => `
    <span class="color-opt ${c === selectedColor ? 'selected' : ''}"
          data-color="${c}" style="background:${c}"></span>
  `).join('');
  wrap.addEventListener('click', e => {
    const opt = e.target.closest('.color-opt');
    if (!opt) return;
    selectedColor = opt.dataset.color;
    wrap.querySelectorAll('.color-opt').forEach(o => o.classList.toggle('selected', o === opt));
  });
}

// ── Freq options ───────────────────────────────────────
function renderFreqOptions() {
  document.querySelectorAll('.freq-btn').forEach(btn => {
    btn.classList.toggle('selected', btn.dataset.freq === selectedFreq);
    btn.addEventListener('click', () => {
      selectedFreq = btn.dataset.freq;
      document.querySelectorAll('.freq-btn').forEach(b => b.classList.toggle('selected', b === btn));
    });
  });
}

// ── Save ───────────────────────────────────────────────
export function initModalEvents() {
  document.getElementById('btnSave')?.addEventListener('click', () => {
    const name = document.getElementById('inputName')?.value.trim();
    if (!name) {
      document.getElementById('inputName')?.classList.add('anim-shake');
      setTimeout(() => document.getElementById('inputName')?.classList.remove('anim-shake'), 400);
      return;
    }
    onSaveCb?.({
      id:    editingId ?? Date.now(),
      name,
      emoji: selectedEmoji,
      color: selectedColor,
      freq:  selectedFreq,
    });
    closeModal();
  });

  document.getElementById('btnCancel')?.addEventListener('click', closeModal);
  document.getElementById('modalClose')?.addEventListener('click', closeModal);
  document.getElementById('modalOverlay')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
  });

  // Enter to save
  document.getElementById('inputName')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') document.getElementById('btnSave')?.click();
  });
}
