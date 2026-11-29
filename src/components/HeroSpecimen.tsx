"use client";

const WORD = "Prathamesh";

export function HeroSpecimen() {
  return (
    <aside className="specimen" aria-label="Wordmark specimen">
      <div className="specimen__canvas">
        <div
          className="specimen__word"
          role="group"
          aria-label="Wordmark"
        >
          {WORD.split("").map((ch, idx) => (
            <span
              key={`${ch}-${idx}`}
              className="specimen__char"
              tabIndex={0}
            >
              {ch}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}
