"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import HeroSection from "@/components/sections/HeroSection";
import ScaleChamberSection from "@/components/sections/ScaleChamberSection";
import MoleculeWallSection from "@/components/sections/MoleculeWallSection";
import IntelligenceLabSection from "@/components/sections/IntelligenceLabSection";
import PublicationsSection from "@/components/sections/PublicationsSection";
import RecognitionSection from "@/components/sections/RecognitionSection";
import EducationStrip from "@/components/sections/EducationStrip";
import ContactConsole from "@/components/sections/ContactConsole";
import { useScrollProgress } from "@/hooks/useScrollProgress";

// R3F Canvas must be client-only (no SSR)
const SceneCanvas = dynamic(() => import("@/components/canvas/SceneCanvas"), {
  ssr: false,
});

export default function Home() {
  const scrollProgress = useScrollProgress();

  // State driven by ScaleChamberSection's scroll callbacks
  const [vesselScale, setVesselScale] = useState(1.0);
  const [cameraZ, setCameraZ] = useState(3.5);

  const handleScaleChange = useCallback((scale: number, camZ: number) => {
    setVesselScale(scale);
    setCameraZ(camZ);
  }, []);

  return (
    <>
      {/* ── Persistent 3D Canvas — fixed behind all DOM content ── */}
      <SceneCanvas
        scrollProgress={scrollProgress}
        vesselScale={vesselScale}
        cameraZ={cameraZ}
      />

      {/* ── DOM sections — transparent where vessel should show through ── */}
      <div className="relative w-full">

        {/* HERO */}
        <HeroSection />

        {/* THE PROCESS */}
        <section
          id="process"
          className="relative flex min-h-screen w-full flex-col justify-center bg-lab-navy/40 border-y border-panel/30 py-28 backdrop-blur-[2px]"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-20 w-full grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-mono text-[10px] text-bio-blue tracking-[0.25em] uppercase">
                [ 01 // THE PROCESS ]
              </span>
              <h2 className="font-sora text-3xl md:text-5xl font-bold tracking-tight text-ink mt-4 mb-6 leading-tight">
                Bioreactor Fluid Dynamics &{" "}
                <span className="text-bio-blue">Yield Kinetics</span>
              </h2>
              <p className="font-sans text-ink-dim leading-relaxed mb-6">
                Upstream bioprocessing requires precise oxygen transfer coefficients,
                carbon source feeding strategies, and pH/DO cascade control. Every
                variable is a lever for maximising titre while minimising shear stress
                on fragile mammalian cells.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  ["K_L a", "> 400 h⁻¹"],
                  ["DO Setpoint", "30–40%"],
                  ["pH Range", "6.8 – 7.2"],
                  ["Temp Control", "±0.1 °C"],
                ].map(([param, value]) => (
                  <div key={param} className="p-3 border border-panel/60 bg-panel/20 rounded-sm">
                    <div className="font-mono text-[9px] text-ink-dim uppercase tracking-wider mb-1">
                      {param}
                    </div>
                    <div className="font-mono text-sm text-bio-blue font-medium">
                      {value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* RIGHT COLUMN — transparent viewport: canvas vessel shows through */}
            <div className="h-80 md:h-[480px] relative flex items-center justify-center">
              {/* Subtle ring to frame where the vessel lives */}
              <div className="absolute inset-8 rounded-full border border-bio-blue/10 pointer-events-none" />
              <div className="absolute inset-16 rounded-full border border-teal/5 pointer-events-none" />
              {/* Tiny label anchored at bottom so it doesn't obscure the vessel */}
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-[0.2em] text-ink-dim/40 select-none">
                Live 3D · Scroll to Scale
              </span>
            </div>
          </div>
        </section>

        {/* SCALE CHAMBER — pinned, scroll-driven */}
        <ScaleChamberSection onScaleChange={handleScaleChange} />

        {/* MOLECULE WALL */}
        <MoleculeWallSection />

        {/* INTELLIGENCE LAB */}
        <IntelligenceLabSection />

        {/* PUBLICATIONS */}
        <PublicationsSection />

        {/* RECOGNITION */}
        <RecognitionSection />

        {/* EDUCATION */}
        <EducationStrip />

        {/* CONTACT CONSOLE */}
        <ContactConsole />
      </div>
    </>
  );
}
