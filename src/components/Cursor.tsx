"use client";

import { useEffect, useRef } from "react";

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return; // skip touch

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = -100,
      my = -100;
    let rx = -100,
      ry = -100;
    let raf = 0;
    let isMagnetic = false;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    function tick() {
      // ring lags behind dot
      rx = lerp(rx, mx, 0.12);
      ry = lerp(ry, my, 0.12);

      if (dot) dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      if (ring) ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;

      raf = requestAnimationFrame(tick);
    }

    function onMove(e: MouseEvent) {
      mx = e.clientX;
      my = e.clientY;
    }

    function onEnterMagnetic(e: Event) {
      isMagnetic = true;
      (e.currentTarget as HTMLElement).addEventListener(
        "mousemove",
        onMagneticMove
      );
      if (ring) ring.classList.add("cursor-ring--magnetic");
    }

    function onLeaveMagnetic(e: Event) {
      isMagnetic = false;
      (e.currentTarget as HTMLElement).removeEventListener(
        "mousemove",
        onMagneticMove
      );
      if (ring) ring.classList.remove("cursor-ring--magnetic");
    }

    function onMagneticMove(e: MouseEvent) {
      if (!isMagnetic) return;
      const el = e.currentTarget as HTMLElement;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      // Pull ring toward element center
      rx = lerp(rx, cx, 0.3);
      ry = lerp(ry, cy, 0.3);
    }

    // attach magnetic to btns and links
    function attachMagnetic() {
      document
        .querySelectorAll("a, button, .specimen__char")
        .forEach((el) => {
          el.addEventListener("mouseenter", onEnterMagnetic as EventListener);
          el.addEventListener("mouseleave", onLeaveMagnetic as EventListener);
        });
    }

    document.addEventListener("mousemove", onMove);
    attachMagnetic();
    raf = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
