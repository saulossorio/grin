// Grin field filter: filters chosen field by field, with operators that depend on the field type.
// Markup: .field-filter[data-fields] > .chip-group > button.field-filter-add. data-fields is JSON:
// [{ "key": "cidade", "label": "Cidade", "type": "text|list|date|number", "options": ["…"] (list only) }].
// The button opens a panel in two steps: the field (with search), then the operator and the value. Each filter becomes a
// chip ("Cidade: é qualquer de “Recife”, “Natal”"); the chip label reopens the filter and the × removes it.
// Operators. Text: contém, é, é qualquer de (values separated by comma, semicolon or line break), não é, está vazio,
// não está vazio. List: é qualquer de, não é, está vazio, não está vazio. Date: antes de, depois de, entre, últimos N dias,
// meses ou anos, está vazio. Number: igual, maior que, menor que, entre, está vazio.
// Every change fires grin:filter with detail = the list of filters { key, op, value, value2, values, n, unit }.
// matchFilter(value, filter, type) and filterSummary(filter, field) serve pages that filter their own rows.
import { icon } from '../../scripts/utils.js';
import { parseDate, maskDate, setupDateFields } from '../datefield/datefield.js';
export const FILTER_OPS = {
  text: [['contains', 'contém'], ['is', 'é'], ['anyOf', 'é qualquer de'], ['isNot', 'não é'], ['empty', 'está vazio'], ['notEmpty', 'não está vazio']],
  list: [['any', 'é qualquer de'], ['not', 'não é'], ['empty', 'está vazio'], ['notEmpty', 'não está vazio']],
  date: [['before', 'antes de'], ['after', 'depois de'], ['between', 'entre'], ['last', 'últimos'], ['empty', 'está vazio']],
  number: [['eq', 'igual'], ['gt', 'maior que'], ['lt', 'menor que'], ['between', 'entre'], ['empty', 'está vazio']],
};
const TYPE_NAMES = { text: 'Texto', list: 'Lista', date: 'Data', number: 'Número' };
const fold = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const splitValues = (v) => String(v || '').split(/[,;\n]/).map((x) => x.trim()).filter(Boolean);
const isoToday = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const shift = (iso, n, unit) => { const d = new Date(`${iso}T00:00`); if (unit === 'dias') d.setDate(d.getDate() + n); else if (unit === 'meses') d.setMonth(d.getMonth() + n); else d.setFullYear(d.getFullYear() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const brDate = (iso) => (iso ? iso.split('-').reverse().join('/') : '');
const toNum = (v) => Number(String(v).replace(/\./g, '').replace(',', '.'));
const empty = (v) => v == null || v === '' || (Array.isArray(v) && !v.length);

export function matchFilter(val, f, type) {
  const op = f.op;
  if (op === 'empty') return empty(val);
  if (op === 'notEmpty') return !empty(val);
  if (type === 'text') { const s = fold(val), q = fold(f.value); if (op === 'contains') return s.includes(q); if (op === 'is') return s === q; if (op === 'isNot') return s !== q; if (op === 'anyOf') return splitValues(f.value).some((x) => fold(x) === s); }
  if (type === 'list') { const arr = Array.isArray(val) ? val : empty(val) ? [] : [val], sel = f.values || []; if (op === 'any') return arr.some((x) => sel.includes(x)); if (op === 'not') return !arr.some((x) => sel.includes(x)); }
  if (type === 'date') { if (empty(val)) return false; const d = String(val).slice(0, 10); if (op === 'before') return d < f.value; if (op === 'after') return d > f.value; if (op === 'between') return d >= f.value && d <= f.value2; if (op === 'last') return d >= shift(isoToday(), -Number(f.n || 0), f.unit || 'dias') && d <= isoToday(); }
  if (type === 'number') { if (empty(val)) return false; const n = Number(val), a = toNum(f.value), b = toNum(f.value2); if (op === 'eq') return n === a; if (op === 'gt') return n > a; if (op === 'lt') return n < a; if (op === 'between') return n >= a && n <= b; }
  return true;
}
export function filterSummary(f, field) {
  const t = field.type, op = f.op, label = (k) => (FILTER_OPS[t].find((o) => o[0] === k) || [, k])[1];
  if (op === 'empty' || op === 'notEmpty') return label(op);
  if (t === 'list') return (op === 'not' ? 'não é ' : '') + (f.values || []).join(', ');
  if (t === 'text') return op === 'anyOf' ? `é qualquer de ${splitValues(f.value).map((x) => `“${x}”`).join(', ')}` : `${label(op)} “${f.value || ''}”`;
  if (t === 'date') { if (op === 'last') return `últimos ${f.n} ${Number(f.n) === 1 ? { dias: 'dia', meses: 'mês', anos: 'ano' }[f.unit] : f.unit}`; if (op === 'between') return `entre ${brDate(f.value)} e ${brDate(f.value2)}`; return `${label(op)} ${brDate(f.value)}`; }
  if (t === 'number') return op === 'between' ? `entre ${f.value} e ${f.value2}` : `${label(op)} ${f.value}`;
  return '';
}

function setup(box) {
  const fields = JSON.parse(box.dataset.fields || '[]'), group = box.querySelector('.chip-group'), add = box.querySelector('.field-filter-add');
  let filters = [], panel = null, st = null;
  const fieldOf = (k) => fields.find((x) => x.key === k);
  const emit = () => box.dispatchEvent(new CustomEvent('grin:filter', { bubbles: true, detail: filters.map((f) => ({ ...f })) }));
  const chips = () => {
    group.querySelectorAll('.chip').forEach((c) => c.remove());
    filters.forEach((f, i) => {
      const d = fieldOf(f.key), text = `${d.label}: ${filterSummary(f, d)}`;
      add.insertAdjacentHTML('beforebegin', `<span class="chip"><button type="button" class="chip-label" data-edit="${i}" title="${esc(text)}">${esc(text)}</button><button type="button" class="chip-remove" data-remove="${i}" aria-label="Remover filtro ${esc(d.label)}">${icon('x', 14)}</button></span>`);
    });
  };
  const close = (back) => { if (!panel) return; panel.remove(); panel = null; add.setAttribute('aria-expanded', 'false'); if (back) (back.isConnected ? back : add).focus(); };
  const valid = () => {
    const d = fieldOf(st.key), t = d.type; if (['empty', 'notEmpty'].includes(st.op)) return true;
    if (t === 'list') return st.values.length > 0; if (t === 'text') return !!st.value.trim();
    if (t === 'date') return st.op === 'last' ? Number(st.n) > 0 : st.op === 'between' ? !!(st.value && st.value2) : !!st.value;
    return st.op === 'between' ? st.value !== '' && st.value2 !== '' : st.value !== '';
  };
  const apply = () => {
    if (!valid()) return; const d = fieldOf(st.key), f = { key: st.key, op: st.op };
    if (!['empty', 'notEmpty'].includes(st.op)) { if (d.type === 'list') f.values = st.values; else if (d.type === 'date' && st.op === 'last') { f.n = st.n; f.unit = st.unit; } else { f.value = st.value; if (st.op === 'between') f.value2 = st.value2; } }
    if (st.idx != null) filters[st.idx] = f; else filters.push(f);
    chips(); emit(); close(add);
  };
  const dateInput = (k, label) => `<div class="date-field"><input class="input" data-date="${k}" inputmode="numeric" maxlength="10" placeholder="dd/mm/aaaa" autocomplete="off" aria-label="${label}" value="${brDate(st[k])}"><button type="button" class="btn ghost icon sm" aria-label="Abrir calendário de ${label}">${icon('calendar')}</button></div>`;
  const render = () => {
    if (st.step === 'field') {
      const q = fold(st.q), used = new Set(filters.map((f) => f.key));
      const items = fields.filter((d) => !q || fold(d.label).includes(q));
      panel.innerHTML = `<input class="input sm" type="search" data-q placeholder="Buscar campo" aria-label="Buscar campo" value="${esc(st.q)}" autocomplete="off">
        <div class="field-filter-fields" role="list">${items.map((d) => `<button type="button" class="menu-item" data-field="${esc(d.key)}"><span>${esc(d.label)}</span><small class="field-filter-type">${used.has(d.key) ? 'em uso · ' : ''}${TYPE_NAMES[d.type]}</small></button>`).join('') || '<p class="field-hint">Nenhum campo encontrado.</p>'}</div>`;
      return;
    }
    const d = fieldOf(st.key), t = d.type, need = !['empty', 'notEmpty'].includes(st.op);
    let val = '';
    if (need && t === 'list') {
      const opts = (d.options || []).filter((o) => !st.q2 || fold(o).includes(fold(st.q2)));
      val = `${(d.options || []).length > 8 ? `<input class="input sm" type="search" data-q2 placeholder="Buscar valor" aria-label="Buscar valor" value="${esc(st.q2 || '')}" autocomplete="off">` : ''}<div class="field-filter-options">${opts.map((o) => `<label class="filter-option"><input type="checkbox" data-opt="${esc(o)}"${st.values.includes(o) ? ' checked' : ''}><span>${esc(o)}</span></label>`).join('')}</div>`;
    } else if (need && t === 'text') val = `<input class="input" data-v="value" aria-label="Valor" value="${esc(st.value)}" autocomplete="off">${st.op === 'anyOf' ? '<div class="field-hint">Valores separados por vírgula ou ponto e vírgula.</div>' : ''}`;
    else if (need && t === 'date' && st.op === 'last') val = `<div class="field-filter-row"><input class="input" data-v="n" inputmode="numeric" aria-label="Quantidade" value="${esc(st.n)}"><select class="select" data-v="unit" aria-label="Unidade">${['dias', 'meses', 'anos'].map((u) => `<option${u === st.unit ? ' selected' : ''}>${u}</option>`).join('')}</select></div>`;
    else if (need && t === 'date') val = st.op === 'between' ? `<div class="field-filter-row">${dateInput('value', 'Data inicial')}${dateInput('value2', 'Data final')}</div>` : dateInput('value', 'Data');
    else if (need && t === 'number') val = st.op === 'between' ? `<div class="field-filter-row"><input class="input" data-v="value" inputmode="decimal" aria-label="De" value="${esc(st.value)}"><input class="input" data-v="value2" inputmode="decimal" aria-label="Até" value="${esc(st.value2)}"></div>` : `<input class="input" data-v="value" inputmode="decimal" aria-label="Valor" value="${esc(st.value)}">`;
    panel.innerHTML = `<div class="field-filter-head">${st.idx == null ? `<button type="button" class="btn ghost icon sm" data-back aria-label="Voltar aos campos">${icon('chevron-left')}</button>` : ''}<b>${esc(d.label)}</b></div>
      <select class="select sm" data-op aria-label="Operador">${FILTER_OPS[t].map(([v, l]) => `<option value="${v}"${v === st.op ? ' selected' : ''}>${l}</option>`).join('')}</select>${val}
      <div class="popover-footer">${st.idx != null ? '<button type="button" class="btn sm ghost" data-del>Remover</button>' : ''}<button type="button" class="btn sm primary" data-apply${valid() ? '' : ' disabled'}>${st.idx != null ? 'Atualizar filtro' : 'Aplicar filtro'}</button></div>`;
    if (setupDateFields) setupDateFields(panel);
  };
  const refreshApply = () => { const b = panel.querySelector('[data-apply]'); if (b) b.disabled = !valid(); };
  const openPanel = (state) => {
    close(); st = state; panel = document.createElement('div'); panel.className = 'popover field-filter-panel open'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Filtro');
    box.append(panel); add.setAttribute('aria-expanded', 'true'); render();
    (panel.querySelector('[data-q]') || panel.querySelector('[data-op]'))?.focus();
    panel.addEventListener('input', (e) => {
      const el = e.target;
      if (el.matches('[data-q]')) { st.q = el.value; render(); const i = panel.querySelector('[data-q]'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); return; }
      if (el.matches('[data-q2]')) { st.q2 = el.value; render(); const i = panel.querySelector('[data-q2]'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); return; }
      if (el.matches('[data-v]')) st[el.dataset.v] = el.dataset.v === 'n' ? el.value.replace(/\D/g, '').slice(0, 4) : el.value;
      if (el.matches('[data-date]')) { const d = parseDate(maskDate(el.value)); const k = el.dataset.date; st[k] = d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` : ''; }
      refreshApply();
    });
    panel.addEventListener('change', (e) => {
      const el = e.target;
      if (el.matches('[data-op]')) { st.op = el.value; render(); panel.querySelector('[data-op]').focus(); return; }
      if (el.matches('[data-opt]')) { const o = el.dataset.opt; st.values = el.checked ? [...st.values, o] : st.values.filter((x) => x !== o); refreshApply(); }
      if (el.matches('[data-v="unit"]')) st.unit = el.value;
      if (el.matches('[data-date]')) el.dispatchEvent(new Event('input', { bubbles: true }));
    });
    panel.addEventListener('click', (e) => {
      const fb = e.target.closest('[data-field]');
      if (fb) { const d = fieldOf(fb.dataset.field); Object.assign(st, { step: 'value', key: d.key, op: FILTER_OPS[d.type][0][0], values: [], value: '', value2: '', n: '2', unit: 'anos', q2: '' }); if (d.type === 'date') st.op = 'last'; render(); panel.querySelector('[data-op]').focus(); return; }
      if (e.target.closest('[data-back]')) { st.step = 'field'; render(); panel.querySelector('[data-q]').focus(); return; }
      if (e.target.closest('[data-apply]')) { apply(); return; }
      if (e.target.closest('[data-del]')) { filters.splice(st.idx, 1); chips(); emit(); close(add); }
    });
    panel.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !e.target.closest('.calendar')) { e.preventDefault(); close(add); }
      else if (e.key === 'Enter' && e.target.matches('input:not([type=checkbox]):not([data-q]):not([data-q2])')) { e.preventDefault(); apply(); }
    });
  };
  add.setAttribute('aria-haspopup', 'dialog'); add.setAttribute('aria-expanded', 'false');
  add.addEventListener('click', () => (panel && st.idx == null ? close(add) : openPanel({ step: 'field', q: '' })));
  group.addEventListener('click', (e) => {
    const ed = e.target.closest('[data-edit]'), rm = e.target.closest('[data-remove]');
    if (rm) { filters.splice(Number(rm.dataset.remove), 1); chips(); emit(); add.focus(); return; }
    if (ed) { const i = Number(ed.dataset.edit), f = filters[i]; openPanel({ step: 'value', idx: i, key: f.key, op: f.op, values: [...(f.values || [])], value: f.value || '', value2: f.value2 || '', n: f.n || '2', unit: f.unit || 'anos', q2: '' }); }
  });
  document.addEventListener('pointerdown', (e) => { if (panel && !box.contains(e.target)) close(); });
}
// setupFilters() also prepares filters added later by the page
export function setupFilters(root = document) { root.querySelectorAll('.field-filter').forEach((b) => { if (b.dataset.grinFilter) return; b.dataset.grinFilter = '1'; setup(b); }); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setupFilters(), { once: true }); else setupFilters();
