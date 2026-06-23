"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const ROLES = [
  "Bioprocess Engineer",
  "Tech Transfer Expert",
  "AI & Genetic Algorithm Researcher",
];

export default function HeroSection() {
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const rolesRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
      )
        .fromTo(
          nameRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
          "-=0.4"
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
          "-=0.5"
        )
        .fromTo(
          rolesRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
          "-=0.4"
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
          "-=0.3"
        )
        .fromTo(
          scrollCueRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.8, ease: "power2.out" },
          "-=0.2"
        );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center"
    >
      {/* Left rail — vertical text label */}
      <div className="absolute left-6 md:left-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3">
        <span
          className="font-mono text-[9px] tracking-[0.3em] text-ink-dim uppercase"
          style={{ writingMode: "vertical-rl" }}
        >
          Biosimilar · Vaccine · GMP · CHO
        </span>
        <div className="w-px h-20 bg-gradient-to-b from-bio-blue/40 to-transparent" />
      </div>

      {/* Main hero content — left-aligned, leaves right side open for 3D vessel */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-20 w-full">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div ref={eyebrowRef} style={{ opacity: 0 }}>
            <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-bio-blue uppercase mb-6">
              <span className="w-6 h-px bg-bio-blue inline-block" />
              Upstream Bioprocess · AI-Driven Optimization · Since 2002
              <span className="w-6 h-px bg-bio-blue inline-block" />
            </span>
          </div>

          {/* H1 */}
          <h1
            ref={nameRef}
            className="font-sora font-bold tracking-tight text-ink mb-4 leading-[1.05]"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", opacity: 0 }}
          >
            Dr. Thadikamala{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #3ec6ff, #2be0c4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Sathish
            </span>
          </h1>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="font-sans text-base md:text-lg text-ink-dim leading-relaxed mb-8 max-w-lg"
            style={{ opacity: 0 }}
          >
            14+ years engineering upstream biomanufacturing systems — from
            250mL shake flasks to GMP-scale 2000L bioreactors for therapeutic
            proteins and viral vaccines.
          </p>

          {/* Role tags */}
          <div
            ref={rolesRef}
            className="flex flex-wrap gap-2 mb-10"
            style={{ opacity: 0 }}
          >
            {ROLES.map((role) => (
              <span
                key={role}
                className="font-mono text-[10px] tracking-widest uppercase px-3 py-1.5 border border-panel bg-panel/40 text-ink-dim hover:border-bio-blue/40 hover:text-bio-blue transition-colors duration-300 rounded-sm"
              >
                {role}
              </span>
            ))}
          </div>

          {/* CTA buttons */}
          <div ref={ctaRef} className="flex gap-4 flex-wrap" style={{ opacity: 0 }}>
            <a
              href="#scales"
              id="hero-cta-primary"
              className="group relative px-7 py-3.5 font-mono text-[11px] tracking-widest uppercase text-void bg-bio-blue hover:bg-teal transition-colors duration-300 rounded-sm overflow-hidden"
            >
              <span className="relative z-10">View Career Timeline</span>
            </a>
            <a
              href="#intelligence"
              id="hero-cta-secondary"
              className="px-7 py-3.5 font-mono text-[11px] tracking-widest uppercase text-bio-blue border border-bio-blue/40 hover:border-bio-blue hover:bg-bio-blue/8 transition-all duration-300 rounded-sm"
            >
              Research & AI Work
            </a>
          </div>
        </div>
      </div>

      {/* Bottom scroll cue */}
      <div
        ref={scrollCueRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ opacity: 0 }}
      >
        <span className="font-mono text-[9px] tracking-[0.3em] text-ink-dim uppercase">
          Scroll to Explore
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-ink-dim/40 to-transparent animate-pulse" />
        {/* Animated chevron */}
        <svg
          width="14"
          height="8"
          viewBox="0 0 14 8"
          fill="none"
          className="animate-bounce text-bio-blue"
        >
          <path
            d="M1 1L7 7L13 1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Subtle data readout — bottom right corner */}
      <div className="absolute bottom-10 right-8 hidden md:flex flex-col gap-1 text-right">
        {[
          ["VESSEL TYPE", "Glass Bioreactor"],
          ["SCALE", "250mL → 2000L"],
          ["CELL LINE", "CHO / HEK293"],
          ["TITER", ">2.5 g/L"],
        ].map(([label, value]) => (
          <div key={label} className="flex gap-3 items-center justify-end">
            <span className="font-mono text-[8px] tracking-widest text-ink-dim uppercase">
              {label}
            </span>
            <span className="font-mono text-[9px] tracking-wider text-bio-blue">
              {value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
