// Grin tooltip, popover and term.
// Tooltip: any element with data-tooltip="text" (usually an icon button that already has the same aria-label).
//   It hides on pointer out, focus out, click and scroll; a page that redraws under the pointer can call hideTip().
// Popover: <button data-popover="id" aria-expanded="false"> opens <div class="popover" id="id" role="dialog" aria-label="…">.
//   Click outside or Esc closes it; focus goes back to the button. The .term and .help-button use the same hook.
const GAP = 8;
// The visible area excludes the scrollbar (innerWidth includes it, and the panel ended up under it)
function place(el, anchor) {
  const a = anchor.getBoundingClientRect(), r = el.getBoundingClientRect();
  const vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight;
  let top = a.bottom + GAP;
  if (top + r.height > vh - GAP && a.top - r.height - GAP > GAP) top = a.top - r.height - GAP;
  const left = Math.min(Math.max(GAP, a.left + a.width / 2 - r.width / 2), vw - r.width - GAP);
  el.style.top = `${Math.round(top)}px`; el.style.left = `${Math.round(left)}px`;
}

let tip;
function showTip(target) {
  if (!tip) { tip = Object.assign(document.createElement('div'), { className: 'tooltip' }); tip.setAttribute('role', 'tooltip'); tip.id = 'grin-tooltip'; document.body.append(tip); }
  tip.textContent = target.dataset.tooltip;
  place(tip, target);
  tip.classList.add('show');
}
export const hideTip = () => tip?.classList.remove('show');
document.addEventListener('pointerover', (e) => { const t = e.target.closest?.('[data-tooltip]'); if (t) showTip(t); });
document.addEventListener('pointerout', (e) => { if (e.target.closest?.('[data-tooltip]')) hideTip(); });
document.addEventListener('focusin', (e) => { const t = e.target.closest?.('[data-tooltip]'); if (t && t.matches(':focus-visible')) showTip(t); });
document.addEventListener('focusout', hideTip);
// A click, a scroll or a redraw that removes the element also hides the tooltip
document.addEventListener('pointerdown', hideTip);
window.addEventListener('scroll', hideTip, { passive: true, capture: true });

let open = null;
function close(returnFocus = false) {
  if (!open) return;
  // fades out before hiding (instant with reduced motion)
  const panel = open.panel;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { panel.classList.add('closing'); setTimeout(() => panel.classList.remove('closing'), 140); }
  panel.classList.remove('open');
  open.button.setAttribute('aria-expanded', 'false');
  if (returnFocus) open.button.focus();
  open = null;
}
document.addEventListener('click', (e) => {
  const button = e.target.closest?.('[data-popover]');
  if (button) {
    const panel = document.getElementById(button.dataset.popover);
    const same = open?.button === button;
    close();
    if (same || !panel) return;
    panel.classList.add('open'); button.setAttribute('aria-expanded', 'true');
    delete panel.dataset.moved;
    place(panel, button);
    open = { panel, button };
    hideTip();
    return;
  }
  // a click outside closes the panel, and so does choosing an item of a menu inside it (help panel)
  if (open && (!open.panel.contains(e.target) || e.target.closest('.menu-item'))) close();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { hideTip(); close(true); } });
addEventListener('scroll', () => { if (open && !('moved' in open.panel.dataset)) place(open.panel, open.button); }, true);
addEventListener('resize', () => { if (open && !('moved' in open.panel.dataset)) place(open.panel, open.button); });

/* Movable panel: a .popover with data-draggable moves by its title (.popover-title), so the person can see what is
   under it without closing it. The panel stays inside the window. After a move it gets data-moved (popover.js stops
   placing it next to its button) and fires "grin:moved" with { x, y }, so a tool that redraws the panel can keep the
   position. Buttons inside the title still work as buttons. */
document.addEventListener('pointerdown', (e) => {
  const handle = e.target.closest?.('.popover[data-draggable] .popover-title');
  if (!handle || e.button !== 0 || e.target.closest('button, a, input, select')) return;
  const panel = handle.closest('.popover'), r = panel.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
  e.preventDefault();
  panel.classList.add('dragging');
  const move = (ev) => {
    const x = Math.round(Math.min(Math.max(8, ev.clientX - dx), innerWidth - r.width - 8));
    const y = Math.round(Math.min(Math.max(8, ev.clientY - dy), innerHeight - 48));
    panel.style.left = x + 'px'; panel.style.top = y + 'px'; panel.dataset.moved = '';
  };
  const up = () => {
    removeEventListener('pointermove', move); removeEventListener('pointerup', up);
    panel.classList.remove('dragging');
    if ('moved' in panel.dataset) panel.dispatchEvent(new CustomEvent('grin:moved', { bubbles: true, detail: { x: parseInt(panel.style.left, 10), y: parseInt(panel.style.top, 10) } }));
  };
  addEventListener('pointermove', move); addEventListener('pointerup', up);
});
