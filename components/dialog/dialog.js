// Grin dialog and drawer behavior, for any <dialog class="dialog|drawer">.
// [data-open="id"] opens it as modal, [data-close] closes the dialog it is in. Esc and a click on the backdrop also close.
// Closing has an exit animation too: the dialog shrinks and fades, the drawer slides back out; then the dialog closes.
import { reducedMotion } from '../../scripts/animations.js';

export function closeDialog(dlg) {
  if (!dlg || !dlg.open || dlg.classList.contains('closing')) return;
  if (reducedMotion()) { dlg.close(); return; }
  dlg.classList.add('closing');
  setTimeout(() => { dlg.classList.remove('closing'); dlg.close(); }, 180);
}

document.addEventListener('click', (e) => {
  const opener = e.target.closest?.('[data-open]');
  if (opener) { document.getElementById(opener.dataset.open)?.showModal(); return; }
  const closer = e.target.closest?.('[data-close]');
  if (closer) { closeDialog(closer.closest('dialog')); return; }
  if (e.target.tagName === 'DIALOG') closeDialog(e.target); // click on the backdrop
});
// Esc: the browser closes at once; Grin animates first
document.addEventListener('cancel', (e) => {
  const d = e.target;
  if (d.tagName === 'DIALOG' && (d.classList.contains('dialog') || d.classList.contains('drawer'))) { e.preventDefault(); closeDialog(d); }
}, true);
