// Grin table: cells marked as in a spreadsheet, only in tables with data-cells. Markup: table.table[data-cells="name"]
// > thead th[data-key] (the columns that take part; the selection column and the action column have no data-key).
// Mouse: a click marks a cell; dragging or Shift+click marks a rectangle; a click on the header (outside its buttons)
// marks the whole column. Keys while a cell is marked and the focus is not in a field: arrows move, Shift+arrows grow
// the rectangle, Shift+Space marks the rows, Ctrl+Space the columns, Ctrl+A everything, Esc clears.
// Ctrl+C (⌘C) copies the rectangle as tab-separated text, with the header row when whole columns are marked.
// Each cell copies td[data-value] when present (the raw number), otherwise the value of its field or its text.
// Paginated tables: tr[data-row] is the position of the row in all the data and table[data-rows] the number of rows,
// so a column covers every row; the page fills e.detail.text in grin:cellcopy for the rows that are not on the page.
// Events: grin:cellselect (detail = { r0, r1, c0, c1, keys, column, cells }) after each change, null when cleared;
// grin:cellcopy (detail = { ...range, text }) before writing the clipboard, with text that the page may replace;
// grin:cellrow (detail = { row }) when the keyboard reaches a row that is not on the page;
// grin:cellopen (detail = { row, key }) on a double click or Enter on a cell, for the page to open the record.
// Right click (or Ctrl+click on a Mac, or the menu key) on a cell: a menu with the actions of the row and the copy of the
// marked cells. Inside the marked rectangle the marking stays; outside it, that cell is marked first. grin:cellmenu
// (detail = { row, key, items }) comes before the menu opens: the page adds { label, icon, onSelect } to items, only
// things such as open and edit, never archiving or deleting. preventDefault() keeps the browser's own menu.
// The keys and the copy work with the focus on the page or in the table; a field or another control keeps its own keys.
// The status goes to [data-cells-status] inside the same .table-wrap (or the element named by data-cells-status on the
// table): number of cells and size, or count, sum and average for one numeric column. preventDefault() on
// grin:cellselect leaves the status to the page. The selection survives a redraw with the same data-cells name.
import { toast } from '../toast/toast.js';
import { icon } from '../../scripts/utils.js';

const state = new Map(); // data-cells name -> { a: [row, col], b: [row, col], column, copied }
let active = null, drag = null;

const nameOf = (t) => t.dataset.cells || t.id || 'table';
const heads = (t) => [...t.querySelectorAll('thead th[data-key]')];
const colOf = (t, cell) => { const th = t.tHead && t.tHead.rows[0] && t.tHead.rows[0].cells[cell.cellIndex]; return th && th.hasAttribute('data-key') ? heads(t).indexOf(th) : -1; };
const bodyRows = (t) => (t.tBodies[0] ? [...t.tBodies[0].rows].filter((r) => !r.classList.contains('skeleton')) : []);
const rowOf = (t, tr) => (tr.dataset.row != null ? Number(tr.dataset.row) : bodyRows(t).indexOf(tr));
const lastRow = (t) => (t.dataset.rows != null ? Number(t.dataset.rows) : bodyRows(t).length) - 1;
const range = (s) => s && { r0: Math.min(s.a[0], s.b[0]), r1: Math.max(s.a[0], s.b[0]), c0: Math.min(s.a[1], s.b[1]), c1: Math.max(s.a[1], s.b[1]) };
// the focus is on the page (the body or a container of the table, such as main[tabindex]) or in the table, outside its fields, and the table is not behind a modal layer (a table inside the open dialog or drawer keeps its keys)
const hasKeys = (t) => { const f = document.activeElement; return !t.closest('[inert]') && [...document.querySelectorAll('dialog[open]')].every((d) => d.contains(t)) && !isField(f) && (!f || f.contains(t) || t.contains(f)); };
const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform);
const fmt = (n) => n.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
const plural = (n, one, many) => `${fmt(n)} ${n === 1 ? one : many}`;

function cellValue(td) {
  if (!td) return '';
  if (td.dataset.value != null) return td.dataset.value;
  const f = td.querySelector('input:not([type=checkbox]):not([type=radio]), select, textarea');
  if (f) return f.tagName === 'SELECT' ? (f.selectedOptions[0] ? f.selectedOptions[0].textContent.trim() : '') : f.value;
  return td.textContent.replace(/\s+/g, ' ').trim();
}

// the visible cells of a column, by row position
function cellsByRow(t) {
  const map = new Map(), hs = heads(t), col = hs.map((h) => h.cellIndex); // the columns are read once: a long table has thousands of cells
  bodyRows(t).forEach((tr, i) => { const cells = tr.cells; map.set(tr.dataset.row != null ? Number(tr.dataset.row) : i, col.map((c) => cells[c])); });
  return { map, hs };
}

function statusEl(t) {
  const sel = t.dataset.cellsStatus;
  if (sel) return document.querySelector(sel);
  const wrap = t.closest('.table-wrap') || t.parentElement;
  return wrap && wrap.querySelector('[data-cells-status]');
}

function statusText(t, R) {
  const nr = R.r1 - R.r0 + 1, nc = R.c1 - R.c0 + 1, key = isMac() ? '⌘C' : 'Ctrl+C';
  if (nc === 1 && nr > 1) {
    const { map, hs } = cellsByRow(t), th = hs[R.c0];
    if (th.classList.contains('numeric')) {
      const vs = []; for (const [r, cols] of map) if (r >= R.r0 && r <= R.r1) { const td = cols[R.c0], raw = cellValue(td), v = td && td.dataset.value != null ? Number(raw) : Number(String(raw).replace(/\./g, '').replace(',', '.')); if (raw !== '' && Number.isFinite(v)) vs.push(v); }
      if (vs.length) { const s = vs.reduce((a, v) => a + v, 0); return `<b>${th.textContent.trim()}</b> · ${plural(vs.length, 'valor', 'valores')} · Soma <b>${fmt(s)}</b> · Média <b>${fmt(s / vs.length)}</b>`; }
    }
  }
  return `<b>${plural(nr * nc, 'célula', 'células')}</b>${nr * nc > 1 ? ` · ${plural(nr, 'linha', 'linhas')} × ${plural(nc, 'coluna', 'colunas')}` : ''} · ${key} copia`;
}

function paint(t) {
  for (const el of t.querySelectorAll('.cell-selected')) el.classList.remove('cell-selected', 'cell-top', 'cell-bottom', 'cell-left', 'cell-right', 'cell-copied');
  const s = state.get(nameOf(t)), R = range(s), st = statusEl(t);
  if (!R) { if (st) st.innerHTML = ''; return; }
  const { map, hs } = cellsByRow(t), mark = (el, r, c, top) => {
    el.classList.add('cell-selected');
    if (top) el.classList.add('cell-top'); if (r === R.r1) el.classList.add('cell-bottom'); if (c === R.c0) el.classList.add('cell-left'); if (c === R.c1) el.classList.add('cell-right');
    if (s.copied) el.classList.add('cell-copied');
  };
  for (const [r, cols] of map) if (r >= R.r0 && r <= R.r1) for (let c = R.c0; c <= R.c1; c++) if (cols[c]) mark(cols[c], r, c, r === R.r0 && !s.column);
  if (s.column) for (let c = R.c0; c <= R.c1; c++) { const th = hs[c]; if (th) { th.classList.add('cell-selected', 'cell-top'); if (c === R.c0) th.classList.add('cell-left'); if (c === R.c1) th.classList.add('cell-right'); if (s.copied) th.classList.add('cell-copied'); } }
  if (!s.copied) return;
  // the dashes of each cell continue those of the cell before it; all the reads come before the writes
  const els = [...t.querySelectorAll('.cell-copied')], at = els.map((el) => el.getBoundingClientRect()); if (!els.length) return;
  const x0 = Math.min(...at.map((r) => r.left)), y0 = Math.min(...at.map((r) => r.top)), shift = (v) => `${-Math.round((v % 10) * 10) / 10}px`;
  els.forEach((el, i) => { el.style.setProperty('--cell-x', shift(at[i].left - x0)); el.style.setProperty('--cell-y', shift(at[i].top - y0)); });
}

// scrolls the active cell into view, below the sticky header and beside the sticky columns
function reveal(t) {
  const s = state.get(nameOf(t)), { map } = cellsByRow(t), td = s && map.get(s.b[0]) && map.get(s.b[0])[s.b[1]]; if (!td) return;
  let box = t.parentElement; while (box && box !== document.body && !/auto|scroll/.test(getComputedStyle(box).overflowY + getComputedStyle(box).overflowX)) box = box.parentElement;
  if (!box || box === document.body) { td.scrollIntoView({ block: 'nearest', inline: 'nearest' }); return; }
  const c = td.getBoundingClientRect(), b = box.getBoundingClientRect(), top = b.top + box.clientTop + t.tHead.offsetHeight, bottom = b.top + box.clientTop + box.clientHeight;
  if (c.top < top) box.scrollTop -= top - c.top; else if (c.bottom > bottom) box.scrollTop += c.bottom - bottom;
  if (getComputedStyle(td).position === 'sticky') return;
  let left = b.left + box.clientLeft, right = left + box.clientWidth;
  for (const x of td.parentElement.cells) if (getComputedStyle(x).position === 'sticky' && getComputedStyle(x).left !== 'auto') left = Math.max(left, x.getBoundingClientRect().right);
    else if (x.classList.contains('sticky-end') && getComputedStyle(x).position === 'sticky') right = Math.min(right, x.getBoundingClientRect().left);
  if (c.left < left) box.scrollLeft -= left - c.left; else if (c.right > right) box.scrollLeft += c.right - right;
}

function announce(t) {
  const s = state.get(nameOf(t)), R = range(s);
  const detail = R ? { ...R, keys: heads(t).slice(R.c0, R.c1 + 1).map((h) => h.dataset.key), column: !!s.column, cells: (R.r1 - R.r0 + 1) * (R.c1 - R.c0 + 1) } : null;
  const ok = t.dispatchEvent(new CustomEvent('grin:cellselect', { bubbles: true, cancelable: true, detail }));
  const st = statusEl(t); if (ok && st && R) st.innerHTML = statusText(t, R);
}

export function selectCells(t, a, b, { column = false, scroll = false } = {}) {
  if (active && active !== t && document.contains(active)) clearCells(active); // one marked table at a time
  state.set(nameOf(t), { a, b, column, scroll }); active = t;
  // the arrows reached a cell outside the page: the page changes the page and redraws. Marking a column or everything keeps the page
  if (scroll && !bodyRows(t).some((tr) => rowOf(t, tr) === b[0])) t.dispatchEvent(new CustomEvent('grin:cellrow', { bubbles: true, detail: { row: b[0] } }));
  const now = document.querySelector(`table.table[data-cells="${CSS.escape(nameOf(t))}"]`) || t;
  paint(now); announce(now); if (scroll) { if (bodyRows(now).some((tr) => rowOf(now, tr) === b[0])) state.get(nameOf(now)).scroll = false; reveal(now); }
}

// for a page that copies the marked cells by itself, such as from a menu: shows the same line as Ctrl+C
export function markCopied(t) { const s = state.get(nameOf(t)); if (s) { s.copied = true; paint(t); } }

export function clearCells(t) { if (!state.has(nameOf(t))) return; state.delete(nameOf(t)); paint(t); announce(t); if (active === t) active = null; }

function copyText(t) {
  const s = state.get(nameOf(t)), R = range(s); if (!R) return '';
  const { map, hs } = cellsByRow(t), clean = (v) => String(v ?? '').replace(/[\t\r\n]+/g, ' '), lines = [];
  // a number in td[data-value] has a decimal point; the copy has a comma, which is what a spreadsheet in Portuguese reads
  const value = (td, c) => { const v = cellValue(td); return td && td.dataset.value != null && hs[c].classList.contains('numeric') && /^-?\d+\.\d+$/.test(v) ? v.replace('.', ',') : v; };
  if (s.column) lines.push(hs.slice(R.c0, R.c1 + 1).map((h) => clean(h.textContent.trim())).join('\t'));
  for (const [r, cols] of [...map].sort((x, y) => x[0] - y[0])) if (r >= R.r0 && r <= R.r1) { const row = []; for (let c = R.c0; c <= R.c1; c++) row.push(clean(value(cols[c], c))); lines.push(row.join('\t')); }
  return lines.join('\r\n');
}

const tableOf = (el) => el && el.closest && el.closest('table.table[data-cells]');
const isField = (el) => el && el.matches && el.matches('input, select, textarea, [contenteditable="true"]');

document.addEventListener('pointerdown', (e) => {
  const t = tableOf(e.target);
  if (!t) { if (active && !e.target.closest('[data-cells-status], .toasts, .cells-menu')) clearCells(active); return; }
  if (e.button !== 0 || (e.ctrlKey && isMac()) || e.target.closest('input, select, textarea, label, .col-resize, thead button, thead a')) return;
  const th = e.target.closest('thead th[data-key]'), td = e.target.closest('tbody td'), s = state.get(nameOf(t));
  if (th) { const c = heads(t).indexOf(th); selectCells(t, e.shiftKey && s && s.column ? [0, s.a[1]] : [0, c], [lastRow(t), c], { column: true }); drag = { t, column: true }; return; }
  if (!td) return;
  const c = colOf(t, td), r = rowOf(t, td.parentElement); if (c < 0) return;
  selectCells(t, e.shiftKey && s && !s.column ? s.a : [r, c], [r, c]); drag = { t, moved: false };
});
document.addEventListener('pointermove', (e) => {
  if (!drag || !(e.buttons & 1)) return;
  const el = document.elementFromPoint(e.clientX, e.clientY), s = state.get(nameOf(drag.t)); if (!el || !s || tableOf(el) !== drag.t) return;
  if (drag.column) { const th = el.closest('thead th[data-key]'); const c = th && heads(drag.t).indexOf(th); if (th && c !== s.b[1]) { s.b = [s.b[0], c]; paint(drag.t); announce(drag.t); } return; }
  const td = el.closest('tbody td'); if (!td) return;
  const c = colOf(drag.t, td), r = rowOf(drag.t, td.parentElement);
  if (c >= 0 && (r !== s.b[0] || c !== s.b[1])) { s.b = [r, c]; drag.moved = true; paint(drag.t); announce(drag.t); }
});
document.addEventListener('pointerup', () => {
  // after a drag, the click that ends it does not open the link or the row
  if (drag && drag.moved) { const stop = (ev) => { ev.stopPropagation(); ev.preventDefault(); }; document.addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => document.removeEventListener('click', stop, true), 0); }
  drag = null;
});
document.addEventListener('pointercancel', () => { drag = null; });
const openCell = (t, row, col) => t.dispatchEvent(new CustomEvent('grin:cellopen', { bubbles: true, detail: { row, key: heads(t)[col].dataset.key } }));
document.addEventListener('dblclick', (e) => {
  const t = tableOf(e.target), td = t && e.target.closest('tbody td'); if (!td || e.target.closest('a, button, input, select, textarea, label')) return;
  const c = colOf(t, td); if (c >= 0) openCell(t, rowOf(t, td.parentElement), c);
});
document.addEventListener('keydown', (e) => {
  const t = active && document.contains(active) ? active : active && document.querySelector(`table.table[data-cells="${CSS.escape(nameOf(active))}"]`);
  const s = t && state.get(nameOf(t)); if (!s || !hasKeys(t)) return;
  const nr = lastRow(t), nc = heads(t).length - 1, mod = e.ctrlKey || e.metaKey;
  const mv = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
  // after the arrows, a name button clicked before does not keep Enter for its own row
  if (mv && !mod && !e.altKey) { e.preventDefault(); if (document.activeElement !== document.body) document.activeElement.blur(); const n = [Math.max(0, Math.min(nr, s.b[0] + mv[0])), Math.max(0, Math.min(nc, s.b[1] + mv[1]))]; selectCells(t, e.shiftKey ? s.a : n, n, { column: e.shiftKey && s.column && !mv[0], scroll: true }); return; }
  if (e.key === 'Enter' && !mod && !e.altKey && !(document.activeElement.closest && document.activeElement.closest('a, button'))) { e.preventDefault(); openCell(t, s.b[0], s.b[1]); return; }
  if (e.key === 'Escape') { e.preventDefault(); clearCells(t); return; } // in a drawer, the next Esc closes it
  if (mod && e.key.toLowerCase() === 'a') { e.preventDefault(); selectCells(t, [0, 0], [nr, nc], { column: true }); return; }
  if (e.key === ' ' && e.shiftKey && !mod) { e.preventDefault(); selectCells(t, [s.a[0], 0], [s.b[0], nc]); return; }
  if (e.key === ' ' && mod) { e.preventDefault(); selectCells(t, [0, s.a[1]], [nr, s.b[1]], { column: true }); }
});
// the text to copy, after the page had the chance to replace it in grin:cellcopy
function textOf(t) {
  const s = state.get(nameOf(t)), R = range(s), detail = { ...R, keys: heads(t).slice(R.c0, R.c1 + 1).map((h) => h.dataset.key), column: !!s.column, text: copyText(t) };
  t.dispatchEvent(new CustomEvent('grin:cellcopy', { bubbles: true, detail }));
  return detail.text;
}
const count = (t) => { const R = range(state.get(nameOf(t))); return (R.r1 - R.r0 + 1) * (R.c1 - R.c0 + 1); };
const copied = (t) => { markCopied(t); toast(plural(count(t), 'célula copiada', 'células copiadas')); };
document.addEventListener('copy', (e) => {
  const t = active && document.contains(active) ? active : null, s = t && state.get(nameOf(t));
  if (!s || !hasKeys(t)) return;
  const sel = getSelection(); if (sel && String(sel).trim()) return; // text marked with the mouse copies as text
  const text = textOf(t); if (!text) return;
  e.preventDefault(); e.clipboardData.setData('text/plain', text); copied(t);
});

// ---------- right-click menu ----------
async function writeClipboard(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* no permission, or a page without https */ }
  const ta = Object.assign(document.createElement('textarea'), { value: text }); ta.style.cssText = 'position:fixed;opacity:0'; document.body.append(ta); ta.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch { /* stays false */ } ta.remove(); return ok;
}
async function copyFromMenu(t) {
  const text = textOf(t); if (!text) return;
  if (await writeClipboard(text)) copied(document.contains(t) ? t : active || t); else toast('Não foi possível copiar.', { type: 'crit' });
}
let menu = null; // { el, tr, focus }
function closeCellsMenu(returnFocus) {
  if (!menu) return;
  const { el, tr, focus } = menu; menu = null; el.remove(); tr.classList.remove('row-menu');
  if (returnFocus && focus && focus !== document.body && document.contains(focus)) focus.focus({ preventScroll: true });
}
function openCellsMenu(t, tr, items, x, y) {
  closeCellsMenu();
  const el = Object.assign(document.createElement('div'), { className: 'menu cells-menu', tabIndex: -1 });
  el.setAttribute('role', 'menu'); el.setAttribute('aria-label', 'Ações da linha');
  for (const it of items) {
    const b = Object.assign(document.createElement('button'), { type: 'button', className: 'menu-item' }), label = Object.assign(document.createElement('span'), { className: 'menu-label', textContent: it.label });
    b.setAttribute('role', 'menuitem'); b.innerHTML = it.icon ? icon(it.icon) : ''; b.append(label);
    if (it.kbd) b.append(Object.assign(document.createElement('kbd'), { textContent: it.kbd }));
    b.addEventListener('click', () => { closeCellsMenu(true); it.onSelect(); }); el.append(b);
  }
  el.addEventListener('contextmenu', (e) => e.preventDefault());
  (t.closest('dialog[open]') || document.body).append(el); // above an open drawer
  const r = el.getBoundingClientRect(), vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight;
  el.style.left = `${Math.max(8, Math.min(x, vw - r.width - 8))}px`;
  el.style.top = `${y + r.height + 8 <= vh ? y : Math.max(8, y - r.height)}px`;
  tr.classList.add('row-menu'); menu = { el, tr, focus: document.activeElement }; el.focus({ preventScroll: true });
}
document.addEventListener('contextmenu', (e) => {
  let t = tableOf(e.target), td = t && e.target.closest('tbody td'), x = e.clientX, y = e.clientY;
  if (!t && active && e.button !== 2 && !e.ctrlKey && document.contains(active) && state.has(nameOf(active)) && hasKeys(active)) { // the menu key, with a cell marked
    const s = state.get(nameOf(active)), cols = cellsByRow(active).map.get(s.b[0]); td = cols && cols[s.b[1]]; if (!td) return;
    t = active; const r = td.getBoundingClientRect(); x = r.left + 12; y = r.bottom;
  }
  closeCellsMenu();
  if (!td || isField(e.target) || e.target.closest('label')) return; // a field keeps the browser's menu, with paste and spelling
  const c = colOf(t, td), tr = td.parentElement, row = rowOf(t, tr), items = []; if (c < 0) return;
  if (!t.dispatchEvent(new CustomEvent('grin:cellmenu', { bubbles: true, cancelable: true, detail: { row, key: heads(t)[c].dataset.key, items } }))) return;
  e.preventDefault();
  if (!td.classList.contains('cell-selected')) selectCells(t, [row, c], [row, c]); else active = t;
  const n = count(t), now = document.contains(t) ? t : active, line = document.contains(tr) ? tr : bodyRows(now).find((l) => rowOf(now, l) === row);
  openCellsMenu(now, line, [...items, { label: n === 1 ? 'Copiar célula' : `Copiar ${fmt(n)} células`, icon: 'copy', kbd: isMac() ? '⌘C' : 'Ctrl+C', onSelect: () => copyFromMenu(now) }], x, y);
});
// while the menu is open, a click outside only closes it and the marking stays, as in the menus of the system
document.addEventListener('pointerdown', (e) => {
  if (!menu || menu.el.contains(e.target)) return;
  closeCellsMenu(); if (e.button !== 0 || (e.ctrlKey && isMac())) return;
  e.stopImmediatePropagation();
  const stop = (ev) => { ev.stopPropagation(); ev.preventDefault(); }; document.addEventListener('click', stop, { capture: true, once: true });
  document.addEventListener('pointerup', () => setTimeout(() => document.removeEventListener('click', stop, true), 0), { capture: true, once: true });
}, true);
document.addEventListener('keydown', (e) => {
  if (!menu) return;
  const els = [...menu.el.querySelectorAll('.menu-item')], i = els.indexOf(document.activeElement), n = els.length;
  const to = { ArrowDown: (i + 1) % n, ArrowUp: i < 1 ? n - 1 : i - 1, Home: 0, End: n - 1 }[e.key];
  if (to != null) els[to].focus(); else if (e.key === 'Escape' || e.key === 'Tab') closeCellsMenu(true); else return;
  e.preventDefault(); e.stopImmediatePropagation();
}, true);
addEventListener('scroll', (e) => { if (menu && !menu.el.contains(e.target)) closeCellsMenu(); }, true);
for (const ev of ['resize', 'blur', 'hashchange']) addEventListener(ev, () => closeCellsMenu());

// setupCells() repaints the selection after the page redraws a table with the same data-cells name
export function setupCells(root = document) { root.querySelectorAll('table.table[data-cells]').forEach((t) => { if (state.has(nameOf(t))) { if (active && !document.contains(active) && nameOf(active) === nameOf(t)) active = t; paint(t); announce(t); const s = state.get(nameOf(t)); if (s.scroll) { s.scroll = false; reveal(t); } } }); }
