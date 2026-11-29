"use client";

import { useEffect, useState } from "react";

export function PageReveal({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Trigger on next frame so CSS transition fires
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      className="page-reveal"
      data-mounted={mounted ? "true" : undefined}
      aria-hidden={false}
    >
      {children}
    </div>
  );
}
