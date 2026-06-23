"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IconVariant } from "@/lib/content";

interface PathDrawIconProps {
  variant: IconVariant;
  className?: string;
}

export default function PathDrawIcon({ variant, className = "" }: PathDrawIconProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const paths = svgRef.current.querySelectorAll("path");
    
    // Set initial state
    paths.forEach(path => {
      const length = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });
    });

    const ctx = gsap.context(() => {
      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: svgRef.current,
          start: "top 85%",
          once: true,
        }
      });
    }, svgRef);

    return () => ctx.revert();
  }, [variant]);

  const getPath = () => {
    switch (variant) {
      case "mab": // Y-shape antibody outline
        return (
          <path
            d="M 12 2 L 12 10 L 4 18 M 12 10 L 20 18 M 8 14 L 6 12 M 16 14 L 18 12 M 10 6 L 14 6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        );
      case "helix": // simple double-helix outline
        return (
          <path
            d="M 6 2 C 18 8, 18 16, 6 22 M 18 2 C 6 8, 6 16, 18 22 M 9 6 L 15 6 M 9 18 L 15 18 M 12 12 L 12 12.1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        );
      case "hexagon": // hexagonal lattice outline
        return (
          <path
            d="M 12 2 L 20 6.5 L 20 15.5 L 12 20 L 4 15.5 L 4 6.5 Z M 12 2 L 12 11 L 20 15.5 M 12 11 L 4 15.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        );
    }
  };

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 24 24"
      className={`w-8 h-8 ${className}`}
    >
      {getPath()}
    </svg>
  );
}
