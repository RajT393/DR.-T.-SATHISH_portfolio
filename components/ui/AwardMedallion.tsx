"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award } from "@/lib/content";

interface AwardMedallionProps {
  award: Award;
  index: number;
}

export default function AwardMedallion({ award, index }: AwardMedallionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !beamRef.current) return;

    const ctx = gsap.context(() => {
      // Fade and slide up the whole row
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      // Light beam sweep effect
      gsap.fromTo(
        beamRef.current,
        { x: "-100%" },
        {
          x: "300%", // sweep far past to ensure it clears
          duration: 1.2,
          ease: "power2.inOut",
          delay: 0.3,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [index]);

  return (
    <div
      ref={containerRef}
      className="relative flex items-start gap-6 p-6 border-b border-panel/30 overflow-hidden group hover:bg-panel/5 transition-colors"
    >
      {/* Sweeping light beam */}
      <div
        ref={beamRef}
        className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-[#d8b673]/20 to-transparent skew-x-[-20deg] pointer-events-none"
      />

      {/* Gold Medallion Icon */}
      <div className="relative flex-shrink-0 w-12 h-12 rounded-full border-2 border-[#d8b673] flex items-center justify-center bg-[#d8b673]/10 shadow-[0_0_15px_rgba(216,182,115,0.15)] group-hover:shadow-[0_0_20px_rgba(216,182,115,0.3)] transition-shadow duration-300">
        <span className="font-mono text-[8px] text-[#d8b673] uppercase font-bold tracking-tighter">
          {award.year}
        </span>
      </div>

      {/* Award Text */}
      <div className="flex-1 pt-1">
        <h4 className="font-sora text-lg font-bold text-ink mb-2 leading-tight">
          {award.title}
        </h4>
        <p className="font-sans text-sm text-ink-dim leading-relaxed">
          {award.desc}
        </p>
      </div>
    </div>
  );
}
