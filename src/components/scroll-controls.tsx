"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { Icon } from "./icons";

export function ScrollControls({ home, topLabel, children }: { home: boolean; topLabel: string; children: ReactNode }) {
  const actionBar = useRef<HTMLDivElement>(null);
  const [trustAtBottom, setTrustAtBottom] = useState(home);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const backToTopVisible = showBackToTop && !trustAtBottom;

  useEffect(() => {
    const trustBar = home ? document.querySelector(".home-intro .trust-bar") : null;

    function update() {
      const bottomBoundary = actionBar.current?.getBoundingClientRect().top || window.innerHeight;
      setTrustAtBottom(trustBar !== null && trustBar.getBoundingClientRect().bottom >= bottomBoundary);
      setShowBackToTop(window.scrollY >= 360);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("pageshow", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("pageshow", update);
    };
  }, [home]);

  function scrollToTop() {
    document.getElementById("inhalt")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="scroll-controls" data-trust-at-bottom={trustAtBottom || undefined}>
      <div className="actionbar" ref={actionBar}>{children}</div>
      <button
        type="button"
        className="back-to-top pressable"
        aria-label={topLabel}
        title={topLabel}
        data-visible={backToTopVisible || undefined}
        inert={!backToTopVisible}
        onClick={scrollToTop}
      >
        <Icon name="arrow-up" />
      </button>
    </div>
  );
}
