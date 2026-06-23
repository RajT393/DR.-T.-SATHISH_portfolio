"use client";

import { CareerEntry } from "@/lib/content";

interface TimelineNodeProps {
  entry: CareerEntry;
  index: number;
  isActive: boolean;
}

// Scale label lookup
const SCALE_LABELS: Record<string, string> = {
  "flask-250mL": "250 mL",
  "bench-10L": "10 L",
  "pilot-1000L": "1,000 L",
  "industrial-2000L": "2,000 L",
  "gmp-cluster": "GMP Cluster",
};

const SCALE_COLORS: Record<string, string> = {
  "flask-250mL": "#8ea4b3",
  "bench-10L": "#2be0c4",
  "pilot-1000L": "#3ec6ff",
  "industrial-2000L": "#3ec6ff",
  "gmp-cluster": "#d8b673",
};

export default function TimelineNode({ entry, index, isActive }: TimelineNodeProps) {
  const color = SCALE_COLORS[entry.scale] ?? "#3ec6ff";
  const scaleLabel = SCALE_LABELS[entry.scale] ?? entry.scale;

  return (
    <div
      className={`timeline-node relative flex gap-5 transition-all duration-500 ${
        isActive ? "opacity-100 translate-y-0" : "opacity-30 translate-y-4"
      }`}
    >
      {/* Index + connector */}
      <div className="flex flex-col items-center flex-shrink-0 pt-1">
        <div
          className="w-7 h-7 rounded-full border-2 flex items-center justify-center font-mono text-[9px] font-bold transition-all duration-500"
          style={{
            borderColor: isActive ? color : "#1b3044",
            color: isActive ? color : "#8ea4b3",
            boxShadow: isActive ? `0 0 12px ${color}55` : "none",
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </div>
        {/* vertical connector line */}
        <div
          className="w-px flex-1 mt-2 min-h-[32px] transition-all duration-500"
          style={{ background: isActive ? `${color}40` : "#0e1a2640" }}
        />
      </div>

      {/* Card content */}
      <div
        className="mb-6 p-5 rounded-sm border flex-1 transition-all duration-500"
        style={{
          borderColor: isActive ? `${color}35` : "#0e1a26",
          background: isActive ? "#0e1a2699" : "#0e1a2630",
          backdropFilter: "blur(8px)",
        }}
      >
        {/* Header row */}
        <div className="flex flex-wrap items-start gap-x-3 gap-y-1 mb-3">
          <span
            className="font-mono text-[9px] tracking-widest uppercase px-2 py-0.5 rounded-sm"
            style={{ color, background: `${color}18` }}
          >
            {entry.years}
          </span>
          <span
            className="font-mono text-[9px] tracking-widest uppercase px-2 py-0.5 rounded-sm border"
            style={{ borderColor: `${color}30`, color: "#8ea4b3" }}
          >
            {scaleLabel} Vessel
          </span>
        </div>

        <h3 className="font-sora text-sm md:text-base font-semibold text-ink mb-1 leading-snug">
          {entry.role}
        </h3>
        <p
          className="font-mono text-[10px] tracking-wider mb-3"
          style={{ color }}
        >
          {entry.org}
        </p>
        <p className="font-sans text-[11px] text-ink-dim leading-relaxed">
          {entry.desc}
        </p>
      </div>
    </div>
  );
}
