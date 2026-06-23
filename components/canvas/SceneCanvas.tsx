"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr, Preload } from "@react-three/drei";
import VesselScene from "./scenes/VesselScene";
import NeuralNetScene from "./scenes/NeuralNetScene";
import AmbientParticles from "./scenes/AmbientParticles";
import { useAdaptiveQuality } from "@/hooks/useAdaptiveQuality";

interface SceneCanvasProps {
  scrollProgress?: number;
  vesselScale?: number;
  cameraZ?: number;
}

export default function SceneCanvas({
  scrollProgress = 0,
  vesselScale = 1,
  cameraZ = 3.5,
}: SceneCanvasProps) {
  const quality = useAdaptiveQuality();

  if (quality.tier === 3) {
    return (
      <div className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center">
        {/* Tier 3 Fallback: CSS gradient vessel silhouette */}
        <div 
          className="w-48 h-96 rounded-full opacity-30 blur-xl"
          style={{
            background: "linear-gradient(180deg, rgba(62,198,255,0.4) 0%, rgba(43,224,196,0.2) 100%)",
            transform: `scale(${vesselScale})`,
            transition: "transform 0.5s ease-out"
          }}
        />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        frameloop="always"
        dpr={quality.dpr as [number, number]}
        camera={{
          position: [0, 0, 3.5],
          fov: 45,
          near: 0.1,
          far: 100,
        }}
        gl={{
          antialias: quality.tier === 1, // Disable MSAA on Tier 2 to save performance
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <AdaptiveDpr pixelated={quality.tier > 1} />
        <Suspense fallback={null}>
          <VesselScene
            scrollProgress={scrollProgress}
            vesselScale={vesselScale}
            cameraZ={cameraZ}
            quality={quality}
          />
          <NeuralNetScene scrollProgress={scrollProgress} quality={quality} />
          <AmbientParticles scrollProgress={scrollProgress} quality={quality} />
        </Suspense>
        <Preload all />
      </Canvas>
    </div>
  );
}
