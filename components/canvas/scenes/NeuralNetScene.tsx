"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Line } from "@react-three/drei";

import { AdaptiveQuality } from "@/hooks/useAdaptiveQuality";

interface NeuralNetSceneProps {
  scrollProgress?: number;
  quality?: AdaptiveQuality;
}

// ── Stable seeded random to avoid position jumps on re-render ─────────────
function seededRandom(seed: number) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

export default function NeuralNetScene({ scrollProgress = 0 }: NeuralNetSceneProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const nodesRef = useRef<THREE.InstancedMesh>(null!);
  const linesGroupRef = useRef<THREE.Group>(null!);
  const opacityRef = useRef(0); // Track current opacity for smooth lerp

  // Layer config — constant, so no deps needed
  const layerCounts = useMemo(() => [4, 6, 6, 3], []);
  const layerSpacing = 1.2;
  const nodeSpacing = 0.55;

  const { positions, edges, phases } = useMemo(() => {
    const pos: [number, number, number][] = [];
    const edg: { start: THREE.Vector3; end: THREE.Vector3 }[] = [];

    let globalIndex = 0;
    const layerIndices: number[][] = [];

    layerCounts.forEach((count, layerIdx) => {
      const z = (layerIdx - (layerCounts.length - 1) / 2) * layerSpacing;
      const currentLayerIndices: number[] = [];

      for (let i = 0; i < count; i++) {
        const x = (i - (count - 1) / 2) * nodeSpacing;
        // Use seeded random so positions NEVER change between renders
        const y = (seededRandom(layerIdx * 100 + i) - 0.5) * 0.4;
        pos.push([x, y, z]);
        currentLayerIndices.push(globalIndex + i);
      }

      layerIndices.push(currentLayerIndices);
      globalIndex += count;
    });

    // Edges between adjacent layers
    for (let l = 0; l < layerIndices.length - 1; l++) {
      const currentLayer = layerIndices[l];
      const nextLayer = layerIndices[l + 1];

      currentLayer.forEach(cIdx => {
        nextLayer.forEach(nIdx => {
          edg.push({
            start: new THREE.Vector3(...pos[cIdx]),
            end: new THREE.Vector3(...pos[nIdx]),
          });
        });
      });
    }

    // Stable per-node phases (no Math.random — use seeded)
    const ph = pos.map((_, i) => seededRandom(i * 37) * Math.PI * 2);

    return { positions: pos, edges: edg, phases: ph };
  }, [layerCounts]);

  const totalNodes = positions.length;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // ── Compute target opacity from scroll range 0.65–0.92 ──
    let targetOpacity = 0;
    const isVisible = scrollProgress > 0.62 && scrollProgress < 0.95;

    if (isVisible) {
      if (scrollProgress <= 0.70) {
        targetOpacity = (scrollProgress - 0.62) / 0.08;
      } else if (scrollProgress >= 0.88) {
        targetOpacity = 1 - (scrollProgress - 0.88) / 0.07;
      } else {
        targetOpacity = 1;
      }
    }
    targetOpacity = Math.max(0, Math.min(1, targetOpacity));

    // Lerp opacity for buttery smooth fade — eliminates flicker
    opacityRef.current += (targetOpacity - opacityRef.current) * 0.04;
    const opacity = opacityRef.current;

    if (groupRef.current) {
      groupRef.current.visible = opacity > 0.01;

      if (opacity > 0.01) {
        // Very slow, gentle rotation — no jitter
        groupRef.current.rotation.y += 0.003;
        groupRef.current.rotation.x = Math.sin(t * 0.07) * 0.06;
      }
    }

    if (opacity <= 0.01) return;

    // ── Pulse nodes (scale breathe) ──
    if (nodesRef.current) {
      for (let i = 0; i < totalNodes; i++) {
        const [x, y, z] = positions[i];
        dummy.position.set(x, y, z);

        const scale = 1 + Math.sin(t * 1.5 + phases[i]) * 0.15;
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        nodesRef.current.setMatrixAt(i, dummy.matrix);
      }
      nodesRef.current.instanceMatrix.needsUpdate = true;
      (nodesRef.current.material as THREE.MeshStandardMaterial).opacity = opacity * 0.9;
    }

    // ── Pulse edges ──
    if (linesGroupRef.current) {
      linesGroupRef.current.children.forEach((child, i) => {
        const mat = (child as THREE.Mesh).material as THREE.Material & { opacity?: number };
        if (mat && mat.opacity !== undefined) {
          const pulse = (Math.sin(t * 2 - i * 0.03) + 1) / 2;
          mat.opacity = opacity * 0.35 * pulse;
        }
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Instanced nodes */}
      <instancedMesh ref={nodesRef} args={[undefined, undefined, totalNodes]}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshStandardMaterial
          color="#2be0c4"
          emissive="#2be0c4"
          emissiveIntensity={1.5}
          transparent
          depthWrite={false}
        />
      </instancedMesh>

      {/* Connecting edges */}
      <group ref={linesGroupRef}>
        {edges.map((edge, i) => (
          <Line
            key={i}
            points={[edge.start, edge.end]}
            color="#3ec6ff"
            lineWidth={0.8}
            transparent
            opacity={0.1}
            depthWrite={false}
          />
        ))}
      </group>
    </group>
  );
}
