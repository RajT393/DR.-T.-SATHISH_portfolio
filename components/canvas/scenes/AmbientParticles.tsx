"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { AdaptiveQuality } from "@/hooks/useAdaptiveQuality";

interface AmbientParticlesProps {
  scrollProgress?: number;
  quality?: AdaptiveQuality;
}

export default function AmbientParticles({ scrollProgress = 0, quality }: AmbientParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null!);
  const COUNT = Math.max(0, Math.floor(300 * (quality?.particleMultiplier ?? 1)));

  const positions = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // Fade in between 0.90 and 1.0 (adjusted slightly to give more room)
    const isVisible = scrollProgress >= 0.85;
    let opacity = 0;
    
    if (isVisible) {
      opacity = (scrollProgress - 0.85) / 0.15;
    }
    opacity = Math.max(0, Math.min(1, opacity));

    if (pointsRef.current) {
      pointsRef.current.visible = opacity > 0;
      if (opacity > 0) {
        pointsRef.current.rotation.y = t * 0.02;
        pointsRef.current.rotation.x = t * 0.01;
        
        const mat = pointsRef.current.material as THREE.PointsMaterial;
        mat.opacity = opacity * 0.6;
      }
    }
    
    if (!isVisible || opacity <= 0) return; // IntersectionObserver-style pause when out of view
  });

  if (COUNT === 0) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#3ec6ff"
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
