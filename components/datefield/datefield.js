// Grin date field. Markup: .date-field > input.input[inputmode=numeric] + button (calendar). Typing keeps only digits
// and writes dd/mm/aaaa; a complete date that does not exist sets aria-invalid. The button opens a calendar below the field.
// Calendar keys: arrows move one day or one week, PageUp/PageDown one month, Home/End the start or end of the week,
// Enter or Space choose, Esc closes and returns focus to the button. Choosing writes the date and fires input and change.
// data-min and data-max (aaaa-mm-dd) on .date-field limit the dates.
import { icon } from '../../scripts/utils.js';
const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const DAYS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'], DAY_NAMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fmt = (d) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
export function parseDate(text) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text || ''); if (!m) return null;
  const d = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
  return d.getDate() === Number(m[1]) && d.getMonth() === Number(m[2]) - 1 ? d : null;
}
export const maskDate = (v) => { const x = v.replace(/\D/g, '').slice(0, 8); return x.length > 4 ? `${x.slice(0, 2)}/${x.slice(2, 4)}/${x.slice(4)}` : x.length > 2 ? `${x.slice(0, 2)}/${x.slice(2)}` : x; };

function setup(box) {
  const input = box.querySelector('input'), btn = box.querySelector('button');
  const min = box.dataset.min || '', max = box.dataset.max || '';
  const allowed = (d) => (!min || iso(d) >= min) && (!max || iso(d) <= max);
  let cal = null, focus = null;
  const check = () => { const done = input.value.length === 10, d = parseDate(input.value); input.setAttribute('aria-invalid', String(done && (!d || !allowed(d)))); };
  input.addEventListener('input', () => { const pos = input.selectionStart === input.value.length; input.value = maskDate(input.value); if (pos) input.setSelectionRange(input.value.length, input.value.length); check(); });
  input.addEventListener('blur', check);
  const close = (back) => { if (!cal) return; cal.remove(); cal = null; btn.setAttribute('aria-expanded', 'false'); if (back) btn.focus(); };
  const choose = (d) => { input.value = fmt(d); check(); input.dispatchEvent(new Event('input', { bubbles: true })); input.dispatchEvent(new Event('change', { bubbles: true })); close(true); };
  const render = () => {
    const y = focus.getFullYear(), m = focus.getMonth(), first = new Date(y, m, 1), today = iso(new Date()), sel = parseDate(input.value);
    const startDay = new Date(y, m, 1 - first.getDay());
    let rows = '';
    for (let w = 0; w < 6; w++) {
      rows += '<tr>';
      for (let i = 0; i < 7; i++) {
        const d = new Date(startDay.getFullYear(), startDay.getMonth(), startDay.getDate() + w * 7 + i), out = d.getMonth() !== m, k = iso(d);
        rows += `<td><button type="button" class="calendar-day${out ? ' outside' : ''}" data-date="${k}" tabindex="${k === iso(focus) ? 0 : -1}"${k === today ? ' aria-current="date"' : ''}${sel && k === iso(sel) ? ' aria-selected="true"' : ''}${allowed(d) ? '' : ' disabled'} aria-label="${d.getDate()} de ${MONTHS[d.getMonth()]} de ${d.getFullYear()}, ${DAY_NAMES[d.getDay()]}">${d.getDate()}</button></td>`;
      }
      rows += '</tr>';
    }
    cal.innerHTML = `<div class="calendar-head"><button type="button" class="btn ghost icon sm" data-step="-1" aria-label="Mês anterior">${icon('chevron-left')}</button><b aria-live="polite">${MONTHS[m]} de ${y}</b><button type="button" class="btn ghost icon sm" data-step="1" aria-label="Próximo mês">${icon('chevron-right')}</button></div>
      <table class="calendar-grid" role="grid"><thead><tr>${DAYS.map((d, i) => `<th scope="col" abbr="${DAY_NAMES[i]}">${d}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>`;
  };
  const moveTo = (d, keepFocus) => { focus = d; render(); if (keepFocus !== false) cal.querySelector(`[data-date="${iso(d)}"]`)?.focus(); };
  const open = () => {
    if (cal) { close(true); return; }
    focus = parseDate(input.value) || new Date();
    cal = document.createElement('div'); cal.className = 'calendar'; cal.setAttribute('role', 'dialog'); cal.setAttribute('aria-label', 'Calendário');
    box.append(cal); btn.setAttribute('aria-expanded', 'true'); moveTo(focus);
    cal.addEventListener('click', (e) => {
      const step = e.target.closest('[data-step]'); if (step) { const n = Number(step.dataset.step); moveTo(new Date(focus.getFullYear(), focus.getMonth() + n, Math.min(focus.getDate(), 28)), false); return; }
      const day = e.target.closest('.calendar-day'); if (day && !day.disabled) choose(new Date(`${day.dataset.date}T00:00`));
    });
    cal.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); return; }
      if (!e.target.classList.contains('calendar-day')) return;
      const f = focus, k = e.key; let d = null;
      if (k === 'ArrowLeft') d = new Date(f.getFullYear(), f.getMonth(), f.getDate() - 1);
      else if (k === 'ArrowRight') d = new Date(f.getFullYear(), f.getMonth(), f.getDate() + 1);
      else if (k === 'ArrowUp') d = new Date(f.getFullYear(), f.getMonth(), f.getDate() - 7);
      else if (k === 'ArrowDown') d = new Date(f.getFullYear(), f.getMonth(), f.getDate() + 7);
      else if (k === 'PageUp') d = new Date(f.getFullYear(), f.getMonth() - 1, Math.min(f.getDate(), 28));
      else if (k === 'PageDown') d = new Date(f.getFullYear(), f.getMonth() + 1, Math.min(f.getDate(), 28));
      else if (k === 'Home') d = new Date(f.getFullYear(), f.getMonth(), f.getDate() - f.getDay());
      else if (k === 'End') d = new Date(f.getFullYear(), f.getMonth(), f.getDate() + 6 - f.getDay());
      if (d) { e.preventDefault(); moveTo(d); }
    });
  };
  btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', open);
  document.addEventListener('pointerdown', (e) => { if (cal && !box.contains(e.target)) close(false); });
}
// setupDateFields() also prepares fields added later by the page
export function setupDateFields(root = document) { root.querySelectorAll('.date-field').forEach((b) => { if (b.dataset.grinDate) return; b.dataset.grinDate = '1'; setup(b); }); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setupDateFields(), { once: true }); else setupDateFields();
