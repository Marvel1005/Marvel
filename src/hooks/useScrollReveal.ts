"use client";

import { useEffect, useRef } from "react";

/**
 * Attach to any container. Children with [data-reveal] get
 * .is-visible when they enter the viewport.
 */
export function useScrollReveal(rootMargin = "0px 0px -60px 0px") {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    document.documentElement.classList.add("js");

    const root = ref.current ?? document;
    const els = Array.from(
      (root instanceof HTMLElement ? root : document).querySelectorAll<HTMLElement>(
        "[data-reveal]"
      )
    );

    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = el.dataset.revealDelay ?? "0";
            el.style.transitionDelay = `${delay}ms`;
            el.classList.add("is-visible");
            io.unobserve(el);
          }
        });
      },
      { rootMargin, threshold: 0.08 }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [rootMargin]);

  return ref;
}
