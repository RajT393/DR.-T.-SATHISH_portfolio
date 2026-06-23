"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TimelineNode from "@/components/ui/TimelineNode";
import { careerTimeline, VESSEL_SCALE_MAP, VESSEL_CAMERA_Z, VesselScale } from "@/lib/content";

interface ScaleChamberSectionProps {
  /** Callback fired whenever the active vessel scale changes */
  onScaleChange: (vesselScale: number, cameraZ: number) => void;
}

export default function ScaleChamberSection({ onScaleChange }: ScaleChamberSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const containerEl = cardsContainerRef.current;
    if (!sectionRef.current || !containerEl) return;

    const ctx = gsap.context(() => {
      // ── Build a master timeline scrubbed by scroll ──────────────────────
      const tl = gsap.timeline({ paused: true });

      // Scroll the cards stack upward as we progress through entries.
      // Calculate dynamic height instead of hardcoded 160px
      const headerHeight = 100; // approximate height of the header
      const containerHeight = containerEl.scrollHeight;
      // We want the last card to be visible, so scroll up by the total height minus some visible space
      const totalScroll = Math.max(0, containerHeight - (window.innerHeight * 0.6));

      tl.to(containerEl, {
        y: -totalScroll,
        ease: "none",
        duration: 1,
      });

      // ── Pin the section + scrub the timeline ────────────────────────────
      ScrollTrigger.create({
        trigger: sectionRef.current,
        // pin the whole section for the scroll duration
        pin: true,
        pinSpacing: true,
        // total scroll range = 9 entries × 350px each
        end: `+=${careerTimeline.length * 350}`,
        scrub: 1.2,
        animation: tl,
        onUpdate: (self) => {
          // Which timeline entry is "active" at this scroll position
          const idx = Math.min(
            Math.floor(self.progress * careerTimeline.length),
            careerTimeline.length - 1
          );
          setActiveIndex(idx);

          // Lerp between adjacent scale values for smooth vessel transition
          const exactF = self.progress * (careerTimeline.length - 1);
          const lo = Math.floor(exactF);
          const hi = Math.min(lo + 1, careerTimeline.length - 1);
          const t = exactF - lo;

          const scaleA = VESSEL_SCALE_MAP[careerTimeline[lo].scale as VesselScale];
          const scaleB = VESSEL_SCALE_MAP[careerTimeline[hi].scale as VesselScale];
          const camZA = VESSEL_CAMERA_Z[careerTimeline[lo].scale as VesselScale];
          const camZB = VESSEL_CAMERA_Z[careerTimeline[hi].scale as VesselScale];

          const interpolatedScale = scaleA + (scaleB - scaleA) * t;
          const interpolatedCamZ = camZA + (camZB - camZA) * t;

          onScaleChange(interpolatedScale, interpolatedCamZ);
        },
      });

      // ── Individual card reveal animations are handled by React state (isActive)
    });

    return () => ctx.revert();
  }, [onScaleChange]);

  const activeEntry = careerTimeline[activeIndex];
  const activeScaleLabel: Record<string, string> = {
    "flask-250mL": "250 mL Shake Flask",
    "bench-10L": "10 L Bench Fermenter",
    "pilot-1000L": "1,000 L Pilot Bioreactor",
    "industrial-2000L": "2,000 L Industrial Bioreactor",
    "gmp-cluster": "GMP Multi-Vessel Cluster",
  };

  return (
    <section
      ref={sectionRef}
      id="scales"
      className="relative w-full min-h-screen overflow-hidden"
    >
      {/* ── Background gradient overlay ── */}
      <div className="absolute inset-0 bg-gradient-to-r from-void/95 via-void/60 to-transparent pointer-events-none z-10" />

      <div className="relative z-20 h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 md:px-20 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* LEFT — Timeline cards column */}
          <div className="relative overflow-hidden" style={{ height: "70vh" }}>
            {/* Section header — stays fixed */}
            <div className="mb-8 flex-shrink-0">
              <span className="font-mono text-[10px] text-bio-blue tracking-[0.25em] uppercase">
                [ 02 // SCALE-UP CHAMBER ]
              </span>
              <h2 className="font-sora text-3xl md:text-4xl font-bold tracking-tight text-ink mt-3 leading-tight">
                Career Through Scale
              </h2>
              <p className="font-sans text-xs text-ink-dim mt-2">
                Scroll to advance through each scale milestone
              </p>
            </div>

            {/* Scrolling cards stack */}
            <div
              ref={cardsContainerRef}
              className="will-change-transform"
              style={{ paddingTop: "0.5rem" }}
            >
              {careerTimeline.map((entry, i) => (
                <TimelineNode
                  key={i}
                  entry={entry}
                  index={i}
                  isActive={i === activeIndex}
                />
              ))}
            </div>

            {/* Bottom fade-out mask */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-void to-transparent pointer-events-none" />
          </div>

          {/* RIGHT — Active scale readout (vessel lives in 3D canvas behind this) */}
          <div className="hidden md:flex flex-col gap-6 items-end text-right">
            {/* Active scale display */}
            <div className="border border-panel/60 bg-panel/20 backdrop-blur-sm p-6 rounded-sm w-64">
              <div className="font-mono text-[9px] text-ink-dim uppercase tracking-widest mb-2">
                Current Scale
              </div>
              <div className="font-sora text-xl font-bold text-bio-blue leading-tight mb-1">
                {activeScaleLabel[activeEntry?.scale] ?? "—"}
              </div>
              <div className="font-mono text-[10px] text-ink-dim">
                {activeEntry?.years}
              </div>
            </div>

            {/* Scale progress pips */}
            <div className="flex flex-col gap-2 items-end">
              {(
                [
                  "flask-250mL",
                  "bench-10L",
                  "pilot-1000L",
                  "industrial-2000L",
                  "gmp-cluster",
                ] as VesselScale[]
              ).map((s) => {
                const reached =
                  VESSEL_SCALE_MAP[s] <=
                  VESSEL_SCALE_MAP[activeEntry?.scale as VesselScale];
                return (
                  <div key={s} className="flex items-center gap-2">
                    <span
                      className="font-mono text-[9px] uppercase tracking-wider transition-colors duration-300"
                      style={{ color: reached ? "#3ec6ff" : "#1b3044" }}
                    >
                      {activeScaleLabel[s]}
                    </span>
                    <div
                      className="w-2 h-2 rounded-full border transition-all duration-300"
                      style={{
                        borderColor: reached ? "#3ec6ff" : "#1b3044",
                        background: reached ? "#3ec6ff" : "transparent",
                        boxShadow: reached ? "0 0 8px #3ec6ff66" : "none",
                      }}
                    />
                  </div>
                );
              })}
            </div>

            {/* Scale-up arrow indicator */}
            <div className="flex flex-col items-center gap-1 opacity-40">
              {[0, 1, 2].map((i) => (
                <svg
                  key={i}
                  width="12"
                  height="7"
                  viewBox="0 0 12 7"
                  fill="none"
                  className="text-bio-blue"
                  style={{ opacity: 1 - i * 0.3 }}
                >
                  <path
                    d="M1 6L6 1L11 6"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ))}
              <span className="font-mono text-[8px] text-ink-dim uppercase tracking-widest mt-1">
                Scale Up
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
