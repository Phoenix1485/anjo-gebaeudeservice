"use client";

import { useEffect } from "react";

export function Reveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const elements = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      element => element.dataset.reveal !== "shown" && element.getBoundingClientRect().top >= window.innerHeight,
    );

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;

        entry.target.setAttribute("data-reveal", "shown");
        observer.unobserve(entry.target);
      }
    });

    elements.forEach(element => {
      element.dataset.reveal = "pending";
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      elements.forEach(element => {
        if (element.dataset.reveal === "pending") element.dataset.reveal = "";
      });
    };
  }, []);

  return null;
}
