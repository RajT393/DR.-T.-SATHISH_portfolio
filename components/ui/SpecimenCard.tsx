"use client";

import { useRef } from "react";
import { useSpring, animated } from "@react-spring/web";
import { Specimen } from "@/lib/content";
import PathDrawIcon from "./PathDrawIcon";

interface SpecimenCardProps {
  specimen: Specimen;
}

const calc = (x: number, y: number, rect: DOMRect) => [
  -(y - rect.top - rect.height / 2) / 15,
  (x - rect.left - rect.width / 2) / 15,
  1.02,
];
const trans = (x: number, y: number, s: number) =>
  `perspective(600px) rotateX(${x}deg) rotateY(${y}deg) scale(${s})`;

export default function SpecimenCard({ specimen }: SpecimenCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [props, set] = useSpring(() => ({
    xys: [0, 0, 1],
    config: { mass: 1, tension: 170, friction: 26 },
  }));

  return (
    <animated.div
      ref={ref}
      className="specimen-card relative p-6 border border-panel/60 bg-panel/10 rounded-sm group backdrop-blur-sm flex flex-col h-full"
      onMouseMove={(e) => {
        if (!ref.current) return;
        set({ xys: calc(e.clientX, e.clientY, ref.current.getBoundingClientRect()) });
      }}
      onMouseLeave={() => set({ xys: [0, 0, 1] })}
      style={{ transform: props.xys.to(trans) }}
    >
      <div className="absolute top-0 right-0 p-4 opacity-30 group-hover:opacity-100 transition-opacity duration-300 text-teal">
        <PathDrawIcon variant={specimen.icon} />
      </div>

      <div className="font-mono text-[9px] tracking-widest text-bio-blue uppercase mb-2">
        {specimen.type}
      </div>
      
      <h3 className="font-sora text-lg font-bold text-ink mb-6 pr-8">
        {specimen.name}
      </h3>

      <div className="flex flex-wrap gap-2 mt-auto pt-4">
        {specimen.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-[8px] tracking-wider uppercase px-2 py-1 border border-ink-dim/20 text-ink-dim rounded-sm"
          >
            {tag}
          </span>
        ))}
      </div>
    </animated.div>
  );
}
