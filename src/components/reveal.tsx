"use client";

import { useEffect } from "react";

export function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const slides = [...document.querySelectorAll("[data-reveal]")].filter(
      element => element.getBoundingClientRect().top >= window.innerHeight,
    );

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;

        entry.target.removeAttribute("data-reveal-ready");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -24px 0px" });

    slides.forEach(element => {
      element.setAttribute("data-reveal-ready", "");
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      slides.forEach(element => element.removeAttribute("data-reveal-ready"));
    };
  }, []);

  return null;
}
