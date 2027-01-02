// Grin: redraw of a part of the page that keeps the elements already on screen.
// morph(el, html, { key }) makes the content of `el` equal to `html` (a string, or a node whose children are used).
// Elements that exist on both sides stay and only change attributes and text, so the transitions of the components,
// the focus and the scroll positions continue. Elements that exist on one side only are added or removed.
//   Matching: elements pair up by tag and key, in order. The key is id, data-key, data-id, name or href; `key(el)`
//     replaces it. Lists that change order need a key on each item.
//   Form fields: the value on the page follows the html. The field in use keeps what the person typed until the html
//     brings another value for it.
//   data-morph="keep": the element stays as it is, with everything inside it. For parts filled by another script.
//   Sortable and resizable tables, filters and comboboxes that Grin already set up are replaced by a new copy, because the
//     set-up adds elements to them. Call setupTables() or setupFilters() afterwards, as with innerHTML.
//   Parts that Grin adds stay (sidebar buttons and states, tab indicator). <i data-icon> becomes the SVG before the comparison.
//   Listeners stay with the elements. Attach them once, or listen on a parent that is not redrawn.
// Fires grin:morph on `el` at the end.
import { paintIcons } from './utils.js';

const FIELDS = { INPUT: 1, SELECT: 1, TEXTAREA: 1 };
const OWN_PARTS = '.sidebar-toggle, .sidebar-menu-button, .tabs-indicator';
const SET_UP = '[data-grin-table], [data-grin-filter], [data-grin-combobox]';
const isOwn = (n) => n.nodeType === 1 && n.matches(OWN_PARTS);
const ownClasses = (el) => (el.classList.contains('sidebar') ? ['collapsed', 'expanding', 'open'] : el.classList.contains('app') ? ['sidebar-collapsed'] : el.classList.contains('tabs') ? ['tabs-ready'] : []);
const defaultKey = (el) => el.id || el.dataset.key || el.dataset.id || el.getAttribute('name') || el.getAttribute('href') || '';

export function morph(el, html, { key = defaultKey } = {}) {
  let source = html;
  if (typeof html === 'string') { const t = document.createElement('template'); t.innerHTML = html; source = t.content; }
  paintIcons(source);
  const nameOf = (n) => (n.nodeType === 1 ? `${n.nodeName}#${key(n)}` : String(n.nodeType));
  const active = document.activeElement;
  const fresh = (n) => document.importNode(n, true);

  const attributes = (a, b) => {
    const inSidebar = !!a.closest('.sidebar'), own = ownClasses(a);
    for (const { name } of [...a.attributes]) {
      if (!b.hasAttribute(name) && !(inSidebar && (name === 'data-tooltip' || name === 'aria-label')) && !(name === 'class' && own.length)) a.removeAttribute(name);
    }
    for (const { name, value } of [...b.attributes]) {
      const v = name === 'class' ? [value, ...own.filter((c) => a.classList.contains(c) && !b.classList.contains(c))].join(' ') : value;
      if (a.getAttribute(name) !== v) a.setAttribute(name, v);
    }
  };
  // `before` is what the html said about the field on the previous drawing
  const fieldState = (f) => (f.nodeName === 'SELECT' ? [...f.options].findIndex((o) => o.defaultSelected)
    : f.type === 'checkbox' || f.type === 'radio' ? f.defaultChecked : f.defaultValue);
  const field = (a, b, before) => {
    if (a === active && before === fieldState(b)) return;
    if (a.nodeName === 'SELECT') {
      const i = fieldState(b), v = i < 0 ? (a.size > 1 || a.multiple ? -1 : 0) : i;
      if (a.multiple) [...a.options].forEach((o) => { o.selected = o.defaultSelected; }); else if (a.selectedIndex !== v) a.selectedIndex = v;
    } else if (a.type === 'checkbox' || a.type === 'radio') {
      a.checked = b.defaultChecked; a.indeterminate = false;
    } else if (a.type !== 'file' && a.value !== b.defaultValue) {
      const at = a === active ? [a.selectionStart, a.selectionEnd] : null;
      a.value = b.defaultValue;
      if (at && at[0] != null) try { a.setSelectionRange(...at); } catch { /* types without a text selection */ }
    }
  };
  const children = (a, b) => {
    let na = a.firstChild;
    for (const nb of [...b.childNodes]) {
      while (na && isOwn(na)) na = na.nextSibling;
      const name = nameOf(nb);
      if (na && nameOf(na) !== name) {
        let x = na.nextSibling; while (x && (isOwn(x) || nameOf(x) !== name)) x = x.nextSibling;
        if (!x) { a.insertBefore(fresh(nb), na); continue; }
        a.insertBefore(x, na); na = x;
      }
      if (!na) { a.appendChild(fresh(nb)); continue; }
      const next = na.nextSibling;
      if (nb.nodeType !== 1) { if (na.nodeValue !== nb.nodeValue) na.nodeValue = nb.nodeValue; } else if (na.dataset?.morph !== 'keep') {
        if ((FIELDS[na.nodeName] && na.type !== nb.type) || na.matches(SET_UP)) a.replaceChild(fresh(nb), na);
        else {
          const before = FIELDS[na.nodeName] ? fieldState(na) : null;
          attributes(na, nb);
          if (na.nodeName !== 'TEXTAREA') children(na, nb); else if (na.defaultValue !== nb.defaultValue) na.defaultValue = nb.defaultValue;
          if (FIELDS[na.nodeName]) field(na, nb, before);
        }
      }
      na = next;
    }
    while (na) { const x = na.nextSibling; if (!isOwn(na)) na.remove(); na = x; }
  };
  children(el, source);
  // moving an element takes the focus away from it
  if (active && active !== document.body && active !== document.activeElement && active.isConnected) active.focus({ preventScroll: true });
  el.dispatchEvent(new CustomEvent('grin:morph', { bubbles: true }));
}
