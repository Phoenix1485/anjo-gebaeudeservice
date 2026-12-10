"use client";

import { useEffect, useRef } from "react";

type Props = {
  name: string;
  status: string;
  skipLabel: string;
};

export function HeroLoader({ name, status, skipLabel }: Props) {
  const screenRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const screen = screenRef.current;
    const image = document.getElementById("hero-photo");

    if (!screen?.showPopover || !(image instanceof HTMLImageElement) || image.complete || location.hash || scrollY > 0) return;

    const listeners = new AbortController();
    const { signal } = listeners;
    const show = window.setTimeout(() => {
      if (image.complete || screen.parentElement?.contains(document.activeElement)) dismiss();
      else screen.showPopover();
    }, 180);
    const deadline = window.setTimeout(dismiss, 1800);

    function dismiss() {
      window.clearTimeout(show);
      window.clearTimeout(deadline);
      listeners.abort();

      if (!screen?.matches(":popover-open")) return;

      const restoreFocus = screen.contains(document.activeElement);
      screen.hidePopover();
      if (restoreFocus) document.getElementById("inhalt")?.focus({ preventScroll: true });
    }

    function dismissOnInteraction(event: Event) {
      const outside = event.target instanceof Node && !screen?.contains(event.target);
      if (outside) dismiss();
    }

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") dismiss();
    }

    function dismissOnContentFocus(event: FocusEvent) {
      if (event.target instanceof Node && screen?.parentElement?.contains(event.target)) {
        dismissOnInteraction(event);
      }
    }

    image.addEventListener("load", dismiss, { once: true, signal });
    image.addEventListener("error", dismiss, { once: true, signal });
    skipRef.current?.addEventListener("click", dismiss, { signal });
    window.addEventListener("scroll", dismiss, { once: true, passive: true, signal });
    window.addEventListener("hashchange", dismiss, { once: true, signal });
    document.addEventListener("pointerdown", dismissOnInteraction, { capture: true, signal });
    document.addEventListener("keydown", dismissOnEscape, { signal });
    document.addEventListener("focusin", dismissOnContentFocus, { signal });
    return dismiss;
  }, []);

  return (
    <div className="hero-loader" popover="manual" ref={screenRef}>
      <div className="hero-loader-content">
        <p className="hero-loader-name">{name}</p>
        <p role="status">{status}</p>
        <button type="button" className="button button-secondary" ref={skipRef} data-underline>
          <span className="underline-label">{skipLabel}</span>
        </button>
      </div>
    </div>
  );
}
