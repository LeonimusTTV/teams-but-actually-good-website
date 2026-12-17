/**
 * Peel-and-stick dragging for anything marked `data-drag`.
 *
 * One document-level listener moves elements through their own `--dx/--dy`
 * custom properties (CSS turns them into `translate`), so it works for any
 * sticker without per-component wiring. When a drag ends, the element
 * receives a bubbling `stickerdrop` event; the click that follows a drag is
 * swallowed so a dropped button or link doesn't also fire.
 *
 * Mouse and pen only: on touch screens stickers stay tappable and the page
 * keeps scrolling.
 */

export const STICKER_DROP = "stickerdrop";

let installed = false;

export function installStickerDrag(): () => void {
  if (installed || typeof window === "undefined") return () => {};
  const fine = window.matchMedia("(pointer: fine)");
  if (!fine.matches) return () => {};
  installed = true;
  document.documentElement.classList.add("can-drag");

  let z = 10;
  let suppressClick = false;

  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    const el = (e.target as Element | null)?.closest<HTMLElement>("[data-drag]");
    if (!el) return;
    e.preventDefault();

    const sx = e.clientX;
    const sy = e.clientY;
    const ox = readOffset(el, "--dx");
    const oy = readOffset(el, "--dy");
    let moving = false;

    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - sx;
      const dy = ev.clientY - sy;
      if (!moving) {
        if (Math.hypot(dx, dy) < 5) return;
        moving = true;
        el.classList.remove("snap");
        el.classList.add("dragging");
        el.style.zIndex = String(++z);
      }
      el.style.setProperty("--dx", `${ox + dx}px`);
      el.style.setProperty("--dy", `${oy + dy}px`);
    };

    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      if (!moving) {
        el.focus({ preventScroll: true });
        return;
      }
      el.classList.remove("dragging");
      suppressClick = true;
      window.setTimeout(() => (suppressClick = false), 80);
      el.dispatchEvent(new CustomEvent(STICKER_DROP, { bubbles: true }));
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  const onClick = (e: MouseEvent) => {
    if (!suppressClick) return;
    e.preventDefault();
    e.stopPropagation();
    suppressClick = false;
  };

  // Double-click a loose sticker (title, badge, logo pill) to put it back.
  const onDblClick = (e: MouseEvent) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>("[data-drag][data-loose]");
    if (el) sendHome(el);
  };

  document.addEventListener("pointerdown", onDown);
  window.addEventListener("click", onClick, true);
  document.addEventListener("dblclick", onDblClick);

  return () => {
    installed = false;
    document.documentElement.classList.remove("can-drag");
    document.removeEventListener("pointerdown", onDown);
    window.removeEventListener("click", onClick, true);
    document.removeEventListener("dblclick", onDblClick);
  };
}

export function readOffset(el: HTMLElement, prop: "--dx" | "--dy"): number {
  return parseFloat(el.style.getPropertyValue(prop)) || 0;
}

export function distanceFromHome(el: HTMLElement): number {
  return Math.hypot(readOffset(el, "--dx"), readOffset(el, "--dy"));
}

/** Animate a sticker back to where it was printed. */
export function sendHome(el: HTMLElement): void {
  el.classList.add("snap");
  el.style.setProperty("--dx", "0px");
  el.style.setProperty("--dy", "0px");
  window.setTimeout(() => el.classList.remove("snap"), 520);
}

/** Put every loose sticker on the page back. */
export function sendAllLooseHome(): void {
  document.querySelectorAll<HTMLElement>("[data-drag][data-loose]").forEach(sendHome);
}
