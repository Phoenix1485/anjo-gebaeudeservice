"use client";

import { useEffect } from "react";

export function UnderlineDirection() {
  useEffect(() => {
    function setDirection(event: PointerEvent) {
      if (event.pointerType === "touch" || !(event.target instanceof Element)) return;

      const link = event.target.closest<HTMLElement>("[data-underline]");
      if (!link || (event.relatedTarget instanceof Node && link.contains(event.relatedTarget))) return;

      const { left, width } = link.getBoundingClientRect();
      link.dataset.underlineOrigin = event.clientX < left + width / 2 ? "left" : "right";
    }

    document.addEventListener("pointerover", setDirection, { passive: true });
    return () => document.removeEventListener("pointerover", setDirection);
  }, []);

  return null;
}
