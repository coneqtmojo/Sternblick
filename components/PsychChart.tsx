"use client";

import { useEffect, useRef, useState } from "react";

type Dim = {
  label: string;
  candidate: number; // 0–100
  ideal: number; // 0–100
};

const dims: Dim[] = [
  { label: "Lederstil", candidate: 78, ideal: 70 },
  { label: "Endringsvilje", candidate: 84, ideal: 75 },
  { label: "Strukturell sans", candidate: 62, ideal: 70 },
  { label: "Sosial intelligens", candidate: 88, ideal: 80 },
  { label: "Risikotoleranse", candidate: 55, ideal: 60 },
  { label: "Resultatorientering", candidate: 72, ideal: 75 },
  { label: "Læringsevne", candidate: 90, ideal: 85 },
  { label: "Verdiforankring", candidate: 80, ideal: 80 },
];

const SIZE = 520;
const C = SIZE / 2;
const R = 200;

function pointAt(angleDeg: number, value: number): [number, number] {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  const r = (value / 100) * R;
  return [C + Math.cos(rad) * r, C + Math.sin(rad) * r];
}

export default function PsychChart() {
  const ref = useRef<SVGSVGElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const step = 360 / dims.length;

  // Build rings
  const rings = [25, 50, 75, 100].map((pct) => {
    const points = dims
      .map((_, i) => pointAt(i * step, pct).join(","))
      .join(" ");
    return points;
  });

  // Ideal polygon
  const idealPoints = dims
    .map((d, i) => pointAt(i * step, d.ideal).join(","))
    .join(" ");

  // Candidate polygon (animated via stroke-dasharray-like reveal)
  const candidatePoints = dims
    .map((d, i) =>
      pointAt(i * step, visible ? d.candidate : 0).join(",")
    )
    .join(" ");

  return (
    <div className="w-full">
      <svg
        ref={ref}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="w-full max-w-[560px] mx-auto"
        role="img"
        aria-label="Eksempel: psykometrisk profil mot ideell rolleprofil"
      >
        {/* Concentric rings */}
        {rings.map((pts, i) => (
          <polygon
            key={i}
            points={pts}
            fill="none"
            stroke="#2a2a33"
            strokeWidth={1}
          />
        ))}

        {/* Spokes + labels */}
        {dims.map((d, i) => {
          const [x, y] = pointAt(i * step, 100);
          const [lx, ly] = pointAt(i * step, 118);
          return (
            <g key={d.label}>
              <line
                x1={C}
                y1={C}
                x2={x}
                y2={y}
                stroke="#1f1f26"
                strokeWidth={1}
              />
              <text
                x={lx}
                y={ly}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#9a958c"
                fontFamily="JetBrains Mono, monospace"
                fontSize={10}
                style={{ letterSpacing: "0.08em" }}
              >
                {d.label.toUpperCase()}
              </text>
            </g>
          );
        })}

        {/* Ideal profile (warm) */}
        <polygon
          points={idealPoints}
          fill="rgba(201, 169, 110, 0.08)"
          stroke="#c9a96e"
          strokeWidth={1.25}
          strokeDasharray="4 4"
        />

        {/* Candidate (teal, animated) */}
        <polygon
          points={candidatePoints}
          fill="rgba(126, 190, 197, 0.18)"
          stroke="#7EBEC5"
          strokeWidth={1.5}
          style={{
            transition: "all 1.6s cubic-bezier(0.2, 0.8, 0.2, 1)",
          }}
        />

        {/* Candidate dots */}
        {dims.map((d, i) => {
          const [x, y] = pointAt(i * step, visible ? d.candidate : 0);
          return (
            <circle
              key={`dot-${i}`}
              cx={x}
              cy={y}
              r={3.5}
              fill="#7EBEC5"
              style={{
                transition: "all 1.6s cubic-bezier(0.2, 0.8, 0.2, 1)",
              }}
            />
          );
        })}
      </svg>

      <div className="flex items-center justify-center gap-8 mt-4 font-mono text-[10px] tracking-[0.2em] uppercase">
        <span className="flex items-center gap-2 text-ink-dim">
          <span
            className="w-3 h-3 inline-block rounded-sm"
            style={{ background: "#7EBEC5" }}
          />
          Kandidat
        </span>
        <span className="flex items-center gap-2 text-ink-dim">
          <span
            className="w-3 h-3 inline-block rounded-sm border"
            style={{
              borderColor: "#c9a96e",
              borderStyle: "dashed",
              background: "transparent",
            }}
          />
          Rolleprofil
        </span>
      </div>
    </div>
  );
}
