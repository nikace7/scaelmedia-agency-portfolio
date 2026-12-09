// Turns one scroll gesture (a wheel or trackpad flick, a swipe, a key press) into one move, and holds the page
// still while that move's animation plays. Scrolling up is never taken over, only held during a move.
// Scrollbar drags and in-page links scroll natively: the scenes then play on their own, without holding the page.

export interface ScrollIntent {
  /** True while a move is playing: every scroll input is swallowed. */
  busy: () => boolean;
  /** A downward scroll of about this many pixels was asked for. Returns true when it started a move (the input is
   *  then swallowed). */
  onDown: (px: number) => boolean;
}

// A trackpad flick keeps sending wheel events for a second or more after the fingers lift. Until the wheel has been
// quiet this long, they still belong to the gesture that started the move.
const QUIET_MS = 180;
const DOWN_KEYS = new Set(['ArrowDown', 'PageDown', ' ']);
const UP_KEYS = new Set(['ArrowUp', 'PageUp']);

const dialogOpen = () => document.querySelector('dialog[open]') !== null;

/** Keys typed into fields, tabs and menus are theirs; Space on a button or link presses it. */
function keyIsForPage(e: KeyboardEvent) {
  const t = e.target instanceof Element ? e.target : null;
  if (!t) return true;
  if (t.closest('input, textarea, select, [contenteditable], [role="tablist"], [role="listbox"], [role="menu"], dialog')) return false;
  return !(e.key === ' ' && t.closest('button, a, summary, label'));
}

export function holdScroll({ busy, onDown }: ScrollIntent) {
  let quietUntil = 0;
  const swallow = (e: Event) => {
    if (e.cancelable) e.preventDefault();
    quietUntil = performance.now() + QUIET_MS;
  };

  addEventListener('wheel', e => {
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || dialogOpen()) return; // zoom, sideways, the reader
    if (busy() || performance.now() < quietUntil) swallow(e);
    else if (e.deltaY > 0 && onDown(e.deltaY * [1, 16, innerHeight][e.deltaMode])) swallow(e);
  }, { passive: false });

  addEventListener('keydown', e => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || dialogOpen() || !keyIsForPage(e)) return;
    const down = DOWN_KEYS.has(e.key) && !(e.key === ' ' && e.shiftKey);
    if (!down && !UP_KEYS.has(e.key) && !(e.key === ' ' && e.shiftKey)) return;
    if (busy()) e.preventDefault();
    else if (down && onDown(e.key === 'ArrowDown' ? 40 : innerHeight * .85)) e.preventDefault();
  });

  // A swipe is judged on its first move: once the browser has started scrolling it, it can't be taken back.
  let startY: number | null = null;
  let judged = false;
  addEventListener('touchstart', e => {
    startY = e.touches.length === 1 ? e.touches[0].clientY : null;
    judged = false;
  }, { passive: true });
  addEventListener('touchmove', e => {
    if (startY === null || dialogOpen()) return;
    if (busy()) { if (e.cancelable) e.preventDefault(); return; }
    if (judged) return;
    const dy = startY - e.touches[0].clientY; // finger moving up = page moving down
    if (dy === 0) return;
    judged = true;
    // A swipe's length isn't known yet; count it as a third of the screen.
    if (dy > 0 && e.cancelable && onDown(innerHeight / 3)) e.preventDefault();
  }, { passive: false });
}
