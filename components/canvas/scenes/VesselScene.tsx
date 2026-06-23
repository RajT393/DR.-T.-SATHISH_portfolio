"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial, Environment } from "@react-three/drei";
import * as THREE from "three";

import { AdaptiveQuality } from "@/hooks/useAdaptiveQuality";

interface VesselSceneProps {
  scrollProgress?: number;
  vesselScale?: number;
  cameraZ?: number;
  quality?: AdaptiveQuality;
}

// ── Fluid particle system inside the vessel ────────────────────────────────
function FluidParticles({ qualityMultiplier = 1 }: { qualityMultiplier?: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null!);
  const COUNT = Math.max(0, Math.floor(600 * qualityMultiplier));

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const initialPositions = useMemo(() => {
    const positions: [number, number, number][] = [];
    for (let i = 0; i < COUNT; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * 0.36;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const y = (Math.random() - 0.5) * 1.35;
      positions.push([x, y, z]);
    }
    return positions;
  }, []);

  const phases = useMemo(
    () => Array.from({ length: COUNT }, () => Math.random() * Math.PI * 2),
    []
  );
  const speeds = useMemo(
    () => Array.from({ length: COUNT }, () => 0.08 + Math.random() * 0.12),
    []
  );
  const particleScales = useMemo(
    () => Array.from({ length: COUNT }, () => 0.008 + Math.random() * 0.012),
    []
  );

  useFrame(({ clock }) => {
    if (!meshRef.current || COUNT === 0) return;
    const t = clock.getElapsedTime();

    for (let i = 0; i < COUNT; i++) {
      const [bx, by, bz] = initialPositions[i];
      const speed = speeds[i];
      const phase = phases[i];

      const orbitRadius = Math.sqrt(bx * bx + bz * bz);
      const baseAngle = Math.atan2(bz, bx);
      const angle = baseAngle + t * speed;

      const x = Math.cos(angle) * orbitRadius;
      const z = Math.sin(angle) * orbitRadius;
      const y = by + Math.sin(t * 0.4 + phase) * 0.05;
      const clampedY = Math.max(-0.67, Math.min(0.67, y));

      dummy.position.set(x, clampedY, z);
      dummy.scale.setScalar(particleScales[i]);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  if (COUNT === 0) return null;

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, COUNT]}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshStandardMaterial
        color="#2be0c4"
        emissive="#2be0c4"
        emissiveIntensity={0.6}
        transparent
        opacity={0.55}
      />
    </instancedMesh>
  );
}

// ── Glass Bioreactor Vessel ────────────────────────────────────────────────
interface BioreactorVesselProps {
  targetScale: number;
  quality?: AdaptiveQuality;
}

function BioreactorVessel({ targetScale, quality }: BioreactorVesselProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const currentScale = useRef(targetScale);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;

    // Idle sway rotation
    groupRef.current.rotation.y = clock.getElapsedTime() * 0.12;

    // Smooth scale lerp toward target
    currentScale.current += (targetScale - currentScale.current) * 0.06;
    groupRef.current.scale.setScalar(currentScale.current);
  });

  return (
    <group ref={groupRef}>
      {/* ── Vessel body (cylinder) */}
      <mesh castShadow>
        <cylinderGeometry args={[0.42, 0.42, 1.5, 64, 1, true]} />
        <MeshTransmissionMaterial
          backside
          backsideThickness={0.3}
          thickness={0.15}
          transmission={0.97}
          roughness={0.02}
          chromaticAberration={0.04}
          anisotropy={0.05}
          distortion={0.0}
          distortionScale={0.2}
          temporalDistortion={0.0}
          ior={1.45}
          color="#c8e8f5"
          attenuationDistance={2.5}
          attenuationColor="#b8e0f0"
        />
      </mesh>

      {/* ── Top dome cap */}
      <mesh position={[0, 0.75, 0]}>
        <sphereGeometry args={[0.42, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <MeshTransmissionMaterial
          backside
          thickness={0.12}
          transmission={0.97}
          roughness={0.02}
          chromaticAberration={0.04}
          ior={1.45}
          color="#c8e8f5"
        />
      </mesh>

      {/* ── Bottom dome cap */}
      <mesh position={[0, -0.75, 0]} rotation={[Math.PI, 0, 0]}>
        <sphereGeometry args={[0.42, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <MeshTransmissionMaterial
          backside
          thickness={0.12}
          transmission={0.97}
          roughness={0.02}
          ior={1.45}
          color="#c8e8f5"
        />
      </mesh>

      {/* ── Fluid particles inside the vessel */}
      <FluidParticles qualityMultiplier={quality?.particleMultiplier ?? 1} />

      {/* ── Agitator shaft */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 1.6, 12]} />
        <meshStandardMaterial color="#4a8fa8" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* ── Impeller blades */}
      {[0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].map((rot, i) => (
        <mesh key={i} position={[0, -0.25, 0]} rotation={[0, rot, 0]}>
          <boxGeometry args={[0.32, 0.025, 0.06]} />
          <meshStandardMaterial color="#4a8fa8" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}

      {/* ── Sparger ring at bottom */}
      <mesh position={[0, -0.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.2, 0.012, 8, 32]} />
        <meshStandardMaterial color="#3a7a94" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* ── Sampling port nozzle */}
      <mesh position={[0.42, 0.1, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.025, 0.025, 0.1, 12]} />
        <meshStandardMaterial color="#4a8fa8" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

// ── Main VesselScene ───────────────────────────────────────────────────────
export default function VesselScene({
  scrollProgress = 0,
  vesselScale = 1,
  cameraZ = 3.5,
  quality,
}: VesselSceneProps) {
  const currentCamY = useRef(0);
  const currentCamZ = useRef(cameraZ);
  const isVisible = scrollProgress < 0.6; // Vessel is only needed early on

  useFrame(({ camera }) => {
    if (!isVisible) return; // IntersectionObserver-style pause when out of view

    // Hero scroll: subtle camera Y tilt
    const targetY = -scrollProgress * 1.2;
    currentCamY.current += (targetY - currentCamY.current) * 0.05;

    // Scale chamber: dolly camera back/forward to keep vessel in frame
    currentCamZ.current += (cameraZ - currentCamZ.current) * 0.06;

    camera.position.y = currentCamY.current;
    camera.position.z = currentCamZ.current;
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      {/* ── Lighting ── */}
      <pointLight position={[2, 2, -1.5]} color="#3ec6ff" intensity={4} distance={8} />
      <pointLight position={[-2, 0.5, 2]} color="#2be0c4" intensity={2.5} distance={8} />
      <ambientLight intensity={0.08} />

      {/* Studio environment for glass reflections */}
      <Environment preset="studio" environmentIntensity={0.15} />

      {/* The bioreactor vessel — receives target scale for smooth lerp */}
      {isVisible && <BioreactorVessel targetScale={vesselScale} quality={quality} />}
    </>
  );
}
