"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import clsx from "clsx";

export type Slide = {
  title: string;
  bullets?: string[];
  note?: string;
};

export default function SlideDeck({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const total = slides.length;
  const current = slides[index];

  const next = useCallback(() => setIndex((i) => Math.min(i + 1, total - 1)), [total]);
  const prev = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "l") next();
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "h") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const pct = useMemo(() => Math.round(((index + 1) / total) * 100), [index, total]);

  return (
    <div className="container">
      <div className="note" style={{display:'flex',gap:8,alignItems:'center',justifyContent:'space-between'}}>
        <div>
          <span className="badge">Use <span className="kbd">?</span> / <span className="kbd">?</span></span>
        </div>
        <div>
          <span className="badge">{index + 1} / {total}</span>
        </div>
      </div>

      <div className="slide" onClick={next} role="button" aria-label="Next slide">
        <h2>{current.title}</h2>
        {current.bullets && (
          <ul>
            {current.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        )}
        {current.note && <div className="note">{current.note}</div>}
      </div>

      <div className="progress" aria-label="Progress">
        <span style={{ width: pct + "%" }} />
      </div>

      <div style={{display:'flex',gap:8,marginTop:12}}>
        <button className={clsx("button")} style={{background:'var(--panel)',color:'var(--text)',border:'1px solid #1f2a37'}} onClick={prev} disabled={index===0}>Prev</button>
        <button className={clsx("button")} onClick={next} disabled={index===total-1}>Next</button>
      </div>
    </div>
  );
}
