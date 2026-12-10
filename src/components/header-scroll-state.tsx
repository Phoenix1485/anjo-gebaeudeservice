"use client";

import { useEffect } from "react";

export function HeaderScrollState() {
  useEffect(() => {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const update = () => {
      const scrolled = window.scrollY > 0;
      if (header.hasAttribute("data-scrolled") !== scrolled) {
        header.toggleAttribute("data-scrolled", scrolled);
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("pageshow", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("pageshow", update);
      header.removeAttribute("data-scrolled");
    };
  }, []);

  return null;
}
