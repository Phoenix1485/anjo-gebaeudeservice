"use client";

import { type ReactNode, useEffect, useRef } from "react";

export function ButtonLabelWave({ children }: { children: ReactNode }) {
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const text = textRef.current;
    const button = text?.closest<HTMLElement>(".button");
    const letters = Array.from(text?.querySelectorAll(".button-label-letter") ?? []);
    if (!text || !button || !letters.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const easing = getComputedStyle(text).getPropertyValue("--ease-out").trim();
    let wave: Animation[] = [];

    function cancelWave() {
      wave.forEach(animation => animation.cancel());
      wave = [];
    }

    function playWave(event: PointerEvent) {
      if (reducedMotion.matches) return;

      cancelWave();
      let origin = 0;
      let closestDistance = Infinity;

      letters.forEach((letter, index) => {
        const { left, right, top, bottom } = letter.getBoundingClientRect();
        const horizontal = Math.max(left - event.clientX, event.clientX - right, 0);
        const vertical = Math.max(top - event.clientY, event.clientY - bottom, 0);
        const distance = horizontal ** 2 + vertical ** 2;

        if (distance < closestDistance) {
          origin = index;
          closestDistance = distance;
        }
      });

      wave = letters.map((letter, index) => letter.animate([
        { transform: "translateY(0)", easing },
        { transform: "translateY(-0.25em)", offset: 0.42, easing },
        { transform: "translateY(0)" },
      ], { duration: 460, delay: Math.abs(index - origin) * 16 }));
    }

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType !== "touch") playWave(event);
    };

    const onPress = (event: PointerEvent) => {
      if (event.pointerType === "touch") playWave(event);
    };

    button.addEventListener("pointerenter", onEnter);
    button.addEventListener("pointerdown", onPress);
    reducedMotion.addEventListener("change", cancelWave);

    return () => {
      button.removeEventListener("pointerenter", onEnter);
      button.removeEventListener("pointerdown", onPress);
      reducedMotion.removeEventListener("change", cancelWave);
      cancelWave();
    };
  }, [children]);

  return <span className="button-label-text" aria-hidden="true" ref={textRef}>{children}</span>;
}
