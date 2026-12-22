// A slim scrollbar that shows only while something scrolls. It floats over the page, so it takes no room and nothing
// moves when a page is long enough to scroll or a dialog opens. app/theme.ts hides the browser's own scrollbars.
// Phones and tablets already have scrollbars like this, so they keep their own.

/** Devices with a mouse or trackpad, as a media query. */
export const DESKTOP = "(hover: hover) and (pointer: fine)";
export const THUMB_CLASS = "scroll-thumb";

const SHOW_FOR = 900; // ms after the last movement
const GAP = 4; // px between the thumb and the edges
const MIN_LENGTH = 36; // px

/** Length of the thumb and how far down its track it sits, in pixels. */
export function thumbPlace(view: number, content: number, scrolled: number, track: number) {
  const length = Math.min(track, Math.max(MIN_LENGTH, (track * view) / content));
  const share = Math.max(0, Math.min(1, scrolled / (content - view)));
  return { length, offset: share * (track - length) };
}

export function floatingScrollbar(): () => void {
  if (!window.matchMedia(DESKTOP).matches) return () => {};
  const thumb = document.createElement("div");
  thumb.className = THUMB_CLASS;
  thumb.setAttribute("aria-hidden", "true");
  document.body.append(thumb);

  const page = document.scrollingElement!;
  let box: Element | null = null; // what's being scrolled
  let until = 0;
  let frame = 0;
  let grabbed: { y: number; top: number } | null = null;

  const track = (el: Element) => {
    const r =
      el === page ? { top: 0, right: page.clientWidth, height: window.innerHeight } : el.getBoundingClientRect();
    return { top: r.top + GAP, right: r.right - GAP, length: r.height - 2 * GAP };
  };

  // follows the box while the thumb shows, since a dialog may be moving or closing
  const draw = () => {
    const over = !grabbed && performance.now() > until && !thumb.matches(":hover");
    if (!box?.isConnected || over || box.scrollHeight - box.clientHeight < 2) {
      thumb.removeAttribute("data-on");
      frame = 0;
      return;
    }
    const t = track(box);
    const { length, offset } = thumbPlace(box.clientHeight, box.scrollHeight, box.scrollTop, t.length);
    thumb.style.height = `${length}px`;
    thumb.style.transform = `translate(${t.right - thumb.offsetWidth}px, ${t.top + offset}px)`;
    thumb.setAttribute("data-on", "");
    frame = requestAnimationFrame(draw);
  };

  const onScroll = (e: Event) => {
    const el = e.target instanceof Element ? e.target : page;
    // text boxes also scroll sideways
    if (grabbed || el.scrollHeight - el.clientHeight < 2) return;
    box = el;
    until = performance.now() + SHOW_FOR;
    frame ||= requestAnimationFrame(draw);
  };
  const onDown = (e: PointerEvent) => {
    if (!box || e.button) return;
    e.preventDefault(); // keeps the focus where it is
    thumb.setPointerCapture(e.pointerId);
    grabbed = { y: e.clientY, top: box.scrollTop };
  };
  const onMove = (e: PointerEvent) => {
    if (!grabbed || !box) return;
    const room = track(box).length - thumb.offsetHeight;
    if (room > 0)
      box.scrollTop = grabbed.top + ((e.clientY - grabbed.y) / room) * (box.scrollHeight - box.clientHeight);
  };
  const onUp = () => {
    grabbed = null;
    until = performance.now() + SHOW_FOR;
  };

  document.addEventListener("scroll", onScroll, { capture: true, passive: true });
  thumb.addEventListener("pointerdown", onDown);
  thumb.addEventListener("pointermove", onMove);
  thumb.addEventListener("lostpointercapture", onUp);
  return () => {
    cancelAnimationFrame(frame);
    document.removeEventListener("scroll", onScroll, { capture: true });
    thumb.remove();
  };
}
