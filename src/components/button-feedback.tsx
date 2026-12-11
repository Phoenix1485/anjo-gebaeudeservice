"use client";

import { useEffect } from "react";

type Point = { x: number; y: number };

const origin: Point = { x: 0, y: 0 };
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function ButtonFeedback() {
  useEffect(() => {
    const hover = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let magnet: { button: HTMLElement; content: HTMLElement } | null = null;
    let position = origin;
    let target = origin;
    let frame = 0;
    let previousTime = 0;

    function resetMagnet() {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
      magnet?.button.style.removeProperty("transform");
      magnet?.content.style.removeProperty("transform");
      magnet = null;
      position = target = origin;
    }

    function animate(time: number) {
      frame = 0;
      if (!magnet?.button.isConnected || !hover.matches) {
        resetMagnet();
        return;
      }

      const elapsed = previousTime ? Math.min(time - previousTime, 32) : 16;
      previousTime = time;
      const amount = 1 - Math.exp(-elapsed / 75);
      const settled = Math.hypot(target.x - position.x, target.y - position.y) < 0.06;
      position = settled ? target : {
        x: position.x + (target.x - position.x) * amount,
        y: position.y + (target.y - position.y) * amount,
      };

      if (settled && target === origin) {
        resetMagnet();
        return;
      }

      const { x, y } = position;
      magnet.button.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      magnet.content.style.transform = `translate3d(${x * 1.65}px, ${y * 1.65}px, 0)`;
      if (!settled) frame = requestAnimationFrame(animate);
    }

    function moveTo(point: Point) {
      target = point;
      if (frame) return;
      previousTime = 0;
      frame = requestAnimationFrame(animate);
    }

    function moveMagnet(event: PointerEvent) {
      if (!magnet || event.pointerType !== "mouse") return;
      if (!(event.target instanceof Node) || !magnet.button.contains(event.target)) return;
      const bounds = magnet.button.getBoundingClientRect();
      const x = (event.clientX - bounds.left + position.x) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top + position.y) / bounds.height - 0.5;
      moveTo({ x: clamp(x * 14, -7, 7), y: clamp(y * 10, -5, 5) });
    }

    function enter(event: PointerEvent) {
      if (!hover.matches || event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
      const button = event.target.closest<HTMLElement>('[data-variant="fill"], [data-variant="magnetic"]');
      if (!button || button.matches(':disabled, [aria-disabled="true"]')) return;
      if (event.relatedTarget instanceof Node && button.contains(event.relatedTarget)) return;

      if (button.dataset.variant === "fill") {
        const bounds = button.getBoundingClientRect();
        const x = clamp(event.clientX - bounds.left, 0, bounds.width);
        const y = clamp(event.clientY - bounds.top, 0, bounds.height);
        const radius = Math.hypot(Math.max(x, bounds.width - x), Math.max(y, bounds.height - y));
        const surface = button.querySelector<HTMLElement>(".button-fill-overlay");
        surface?.style.setProperty("--fill-x", `${x}px`);
        surface?.style.setProperty("--fill-y", `${y}px`);
        surface?.style.setProperty("--fill-radius", `${Math.ceil(radius)}px`);
        return;
      }

      const content = button.querySelector<HTMLElement>(".button-content");
      if (!content) return;
      if (magnet?.button !== button) {
        resetMagnet();
        magnet = { button, content };
      }
      moveMagnet(event);
    }

    function leave(event: PointerEvent) {
      if (!magnet || !(event.target instanceof Node) || !magnet.button.contains(event.target)) return;
      if (event.relatedTarget instanceof Node && magnet.button.contains(event.relatedTarget)) return;
      moveTo(origin);
    }

    document.addEventListener("pointerover", enter, { passive: true });
    document.addEventListener("pointermove", moveMagnet, { passive: true });
    document.addEventListener("pointerout", leave, { passive: true });
    window.addEventListener("blur", resetMagnet);
    hover.addEventListener("change", resetMagnet);
    return () => {
      document.removeEventListener("pointerover", enter);
      document.removeEventListener("pointermove", moveMagnet);
      document.removeEventListener("pointerout", leave);
      window.removeEventListener("blur", resetMagnet);
      hover.removeEventListener("change", resetMagnet);
      resetMagnet();
    };
  }, []);

  return null;
}
