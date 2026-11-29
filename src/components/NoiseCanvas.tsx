"use client";

import { useEffect, useRef } from "react";

export function NoiseCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let frame = 0;
    let lastDraw = 0;

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const w = Math.floor(rect.width || canvas.offsetWidth || window.innerWidth);
      const h = Math.floor(rect.height || canvas.offsetHeight || window.innerHeight);
      if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
        canvas.width = w;
        canvas.height = h;
      }
    }

    function drawNoise() {
      if (!canvas || !ctx) return;
      const { width, height } = canvas;
      if (!width || !height || width <= 0 || height <= 0) return;

      const imageData = ctx.createImageData(width, height);
      const data = imageData.data;
      const off = frame * 1337;

      for (let i = 0; i < data.length; i += 4) {
        const v = ((Math.random() * 255 + off) & 255) | 0;
        data[i] = v;
        data[i + 1] = v;
        data[i + 2] = v;
        data[i + 3] = 8; // very low alpha = subtle
      }

      ctx.putImageData(imageData, 0, 0);
      frame = (frame + 1) % 60;
    }

    function animate(timestamp: number) {
      if (timestamp - lastDraw > 40) {
        drawNoise();
        lastDraw = timestamp;
      }
      raf = requestAnimationFrame(animate);
    }

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="noise-canvas"
      aria-hidden="true"
    />
  );
}
