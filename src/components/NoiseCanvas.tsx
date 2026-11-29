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

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    function drawNoise() {
      if (!canvas || !ctx) return;
      const { width, height } = canvas;
      const imageData = ctx.createImageData(width, height);
      const data = imageData.data;
      // Use frame offset to animate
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

    function animate() {
      drawNoise();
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
