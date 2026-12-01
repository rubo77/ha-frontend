import type { HASSDomCurrentTargetEvent } from "./fire_event";

/**
 * Set a title just-in-time on hover when the text of a target element is
 * truncated ("…"). Use as an event handler on an ancestor of the hover
 * target, e.g. `@mouseover=${titleOnTruncation(name, "#name")}`.
 *
 * Tile cards render the name with `pointer-events: none`, so hovering it
 * hits the `.background` click overlay — the title goes on that overlay
 * (the event target), not the card host. Feature controls sit above the
 * overlay and get their own events, so the tooltip only appears over the
 * icon/name/click region and never over sliders or buttons. Interactive
 * icons use `.container.background` and are excluded as well.
 *
 * Measures the content box via Range so truncation clipped inside a
 * child's shadow root (e.g. ha-badge) is detected as well.
 */
export const titleOnTruncation =
  (text: string | undefined, targetSelector?: string) =>
  (ev: HASSDomCurrentTargetEvent<HTMLElement>): void => {
    const target = ev.target;
    const overlay =
      target instanceof Element
        ? target.closest<HTMLElement>(".background:not(.container)")
        : null;
    if (!overlay) {
      return;
    }
    const host = ev.currentTarget;
    const el =
      (targetSelector
        ? host.querySelector<HTMLElement>(targetSelector)
        : host) ?? host;
    const range = el.ownerDocument.createRange();
    range.selectNodeContents(el);
    const truncated =
      el.scrollWidth > el.clientWidth + 1 ||
      range.getBoundingClientRect().width > el.clientWidth + 1;
    overlay.title = truncated && text ? text : "";
  };
