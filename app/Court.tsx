"use client";

import { useState } from "react";
import { zones, type ZoneId } from "./site";

// Highlighted area of each zone on the court drawing (SVG units).
const areas: Record<ZoneId, { x: number; y: number; w: number; h: number }> = {
  serve: { x: 210, y: 45, w: 180, h: 270 },
  net: { x: 330, y: 45, w: 120, h: 270 },
  baseline: { x: 30, y: 45, w: 90, h: 270 },
};

export default function Court() {
  const [active, setActive] = useState<ZoneId>("serve");
  const zone = zones.find((z) => z.id === active)!;
  const a = areas[active];

  return (
    <div className="court-block">
      <svg className="court" viewBox="0 0 780 360" aria-hidden="true">
        <rect width="780" height="360" className="surround" />
        <rect x="30" y="45" width="720" height="270" className="surface" />
        <rect className="highlight" x={a.x} y={a.y} width={a.w} height={a.h} />
        <g className="lines">
          <rect x="30" y="45" width="720" height="270" />
          <path d="M30 79H750M30 281H750M210 79V281M570 79V281M210 180H570M30 180h12M750 180h-12" />
        </g>
        <path className="netline" d="M390 30V330" />
        <circle className="ball" cx={a.x + a.w / 2} cy="130" r="9" />
      </svg>

      <div className="zone-tabs" role="group" aria-label="Choose a part of the game">
        {zones.map((z) => (
          <button key={z.id} type="button" aria-pressed={z.id === active} onClick={() => setActive(z.id)}>
            {z.label}
          </button>
        ))}
      </div>

      <div className="zone-text" aria-live="polite">
        <h3>{zone.heading}</h3>
        <p>{zone.text}</p>
      </div>
    </div>
  );
}
