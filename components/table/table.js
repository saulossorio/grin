// Grin table: sorting and column width. Markup: table.table[data-sortable] > thead th[data-key] > button (sort) and span.col-resize (width).
// Sort: a click sorts by that column and toggles the direction; Shift+click adds the column as the next sort key, toggles it,
// or removes it on the third click. Each sorted th gets aria-sort; with two or more keys, span.sort-order shows the position.
// The table fires grin:sort with detail = [{ key, dir }] in order; the page sorts the rows. With data-sort="local" on the
// table, the script sorts the tbody rows itself by the cell text (numbers in .numeric cells).
// Width: drag span.col-resize, or focus it and press ← or → (16 px; Shift for 64 px). Double-click restores the width.
// The table fires grin:resize with detail = { key, width }. Minimum width: 64 px.
const keyOf = (th) => th.dataset.key || th.textContent.trim();

function readSort(table) {
  return [...table.querySelectorAll('thead th[aria-sort]')]
    .map((th) => ({ th, key: keyOf(th), dir: th.getAttribute('aria-sort') === 'descending' ? 'desc' : 'asc', n: Number(th.dataset.sortOrder || 1) }))
    .sort((a, b) => a.n - b.n);
}

function writeSort(table, list) {
  table.querySelectorAll('thead th').forEach((th) => { th.removeAttribute('aria-sort'); delete th.dataset.sortOrder; th.querySelector('.sort-order')?.remove(); });
  list.forEach((s, i) => {
    s.th.setAttribute('aria-sort', s.dir === 'desc' ? 'descending' : 'ascending'); s.th.dataset.sortOrder = String(i + 1);
    if (list.length > 1) s.th.querySelector('button')?.insertAdjacentHTML('beforeend', `<span class="sort-order" aria-label="ordem ${i + 1}">${i + 1}</span>`);
  });
  if (table.dataset.sort === 'local') sortRows(table, list);
  table.dispatchEvent(new CustomEvent('grin:sort', { bubbles: true, detail: list.map(({ key, dir }) => ({ key, dir })) }));
}

function sortRows(table, list) {
  const heads = [...table.querySelectorAll('thead th')], body = table.tBodies[0]; if (!body) return;
  const col = list.map((s) => ({ i: heads.indexOf(s.th), dir: s.dir === 'desc' ? -1 : 1, num: s.th.classList.contains('numeric') }));
  const val = (tr, c) => { const t = tr.cells[c.i]?.textContent.trim() ?? ''; return c.num ? Number(t.replace(/\./g, '').replace(',', '.')) || 0 : t; };
  const rows = [...body.rows].filter((r) => !r.classList.contains('skeleton')).sort((a, b) => { for (const c of col) { const x = val(a, c), y = val(b, c); const r = c.num ? x - y : String(x).localeCompare(String(y), 'pt-BR', { sensitivity: 'base', numeric: true }); if (r) return r * c.dir; } return 0; });
  body.append(...rows, ...body.querySelectorAll('tr.skeleton'));
}

function setupSort(table) {
  table.querySelectorAll('thead th > button').forEach((btn) => btn.addEventListener('click', (e) => {
    const th = btn.closest('th'); let list = readSort(table); const cur = list.find((s) => s.th === th);
    if (e.shiftKey) {
      if (!cur) list.push({ th, key: keyOf(th), dir: 'asc' });
      else if (cur.dir === 'asc') cur.dir = 'desc';
      else list = list.filter((s) => s !== cur);
    } else list = [{ th, key: keyOf(th), dir: cur && list.length === 1 && cur.dir === 'asc' ? 'desc' : 'asc' }];
    writeSort(table, list);
  }));
}

function setupResize(table) {
  table.querySelectorAll('thead .col-resize').forEach((h) => {
    const th = h.closest('th'); const start = th.style.width;
    h.setAttribute('role', 'separator'); h.setAttribute('aria-orientation', 'vertical'); h.tabIndex = 0;
    if (!h.hasAttribute('aria-label')) h.setAttribute('aria-label', `Largura da coluna ${keyOf(th)}`);
    const set = (w) => { th.style.width = `${Math.max(64, Math.round(w))}px`; table.dispatchEvent(new CustomEvent('grin:resize', { bubbles: true, detail: { key: keyOf(th), width: th.offsetWidth } })); };
    h.addEventListener('pointerdown', (e) => {
      e.preventDefault(); h.setPointerCapture(e.pointerId); const x0 = e.clientX, w0 = th.offsetWidth;
      const move = (ev) => set(w0 + ev.clientX - x0);
      const up = () => { h.removeEventListener('pointermove', move); h.removeEventListener('pointerup', up); };
      h.addEventListener('pointermove', move); h.addEventListener('pointerup', up);
    });
    h.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); set(th.offsetWidth + (e.key === 'ArrowRight' ? 1 : -1) * (e.shiftKey ? 64 : 16)); } });
    h.addEventListener('dblclick', () => { th.style.width = start; table.dispatchEvent(new CustomEvent('grin:resize', { bubbles: true, detail: { key: keyOf(th), width: th.offsetWidth } })); });
  });
}

// Only tables that ask for it (data-sortable or a .col-resize handle) get the script, so tables sorted by the page keep working.
// setupTables() also prepares tables added later by the page
export function setupTables(root = document) { root.querySelectorAll('table.table').forEach((t) => { if (t.dataset.grinTable || !(t.hasAttribute('data-sortable') || t.querySelector('.col-resize'))) return; t.dataset.grinTable = '1'; if (t.hasAttribute('data-sortable')) setupSort(t); setupResize(t); }); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setupTables(), { once: true }); else setupTables();
