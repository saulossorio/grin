// Grin: screen and step change with the View Transitions API.
// swapView(update, { direction }) runs update() (the function that redraws the screen or the step) inside a view
// transition. The element with .view-swap (one per page) animates: the old content fades out and the new one comes in
// from the right ('forward', the default), from the left ('back') or only fades in ('none'). The rest of the page,
// page header included, stays in place. Durations come from the motion tokens (--dur-fast out, --dur-slow in).
// Without the API, or with "reduce motion" on, update() runs directly and nothing moves.
// Returns a Promise that resolves when the movement ends (at once when there is no movement).
export function swapView(update, { direction = 'forward' } = {}) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || typeof document.startViewTransition !== 'function') {
    return Promise.resolve().then(update).then(() => undefined);
  }
  const root = document.documentElement;
  root.dataset.viewSwap = ['back', 'none'].includes(direction) ? direction : 'forward';
  const t = document.startViewTransition(update);
  t.ready.catch(() => {});
  return t.finished.catch(() => {}).finally(() => { if (!document.activeViewTransition || document.activeViewTransition === t) delete root.dataset.viewSwap; });
}
