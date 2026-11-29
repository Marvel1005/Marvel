"use client";

import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function randomChar() {
  return CHARS[Math.floor(Math.random() * CHARS.length)];
}

interface ScrambleTextProps {
  words: string[];
  className?: string;
  intervalMs?: number;
  delay?: number;
}

export function ScrambleText({
  words,
  className = "",
  intervalMs = 2600,
  delay = 300,
}: ScrambleTextProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const currentWord = words[wordIndex] ?? "";
  const [displayed, setDisplayed] = useState<string[]>(() =>
    Array.from(words[0] ?? "")
  );
  const [resolved, setResolved] = useState<number>((words[0] ?? "").length);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const target = words[wordIndex] ?? "";
    let frame = 0;
    let pos = 0;

    function tick() {
      frame++;
      setDisplayed(() => {
        const next = Array.from(target);
        for (let i = pos; i < target.length; i++) {
          next[i] = target[i] === " " || target[i] === "-" ? target[i] : randomChar();
        }
        if (frame % 2 === 0 && pos < target.length) {
          next[pos] = target[pos];
          pos++;
          setResolved(pos);
        }
        return next;
      });

      if (pos < target.length) {
        timerRef.current = setTimeout(tick, 38);
      }
    }

    const start = setTimeout(
      () => {
        setResolved(0);
        tick();
      },
      wordIndex === 0 ? delay : 0
    );

    const cycle = setTimeout(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);

    return () => {
      clearTimeout(start);
      clearTimeout(cycle);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [wordIndex, words, intervalMs, delay]);

  return (
    <span className={className} aria-label={currentWord}>
      {displayed.map((ch, i) => (
        <span
          key={i}
          className={i < resolved ? "scramble-char--done" : "scramble-char--live"}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}
