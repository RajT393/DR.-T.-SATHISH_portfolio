"use client";

import { useState, useEffect } from "react";

export type QualityTier = 1 | 2 | 3;

export interface AdaptiveQuality {
  tier: QualityTier;
  particleMultiplier: number;
  dpr: number | [number, number];
  postProcessingEnabled: boolean;
}

export function useAdaptiveQuality(): AdaptiveQuality {
  // Default to Tier 1 on SSR
  const [quality, setQuality] = useState<AdaptiveQuality>({
    tier: 1,
    particleMultiplier: 1,
    dpr: [1, 2],
    postProcessingEnabled: true,
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    
    let hasWebGL2 = false;
    try {
      const canvas = document.createElement("canvas");
      hasWebGL2 = !!(window.WebGL2RenderingContext && canvas.getContext("webgl2"));
    } catch (e) {
      // Ignore
    }

    const isMobile = window.innerWidth < 768;
    const isVerySmall = window.innerWidth < 400 && window.devicePixelRatio < 2;

    if (prefersReducedMotion || !hasWebGL2 || isVerySmall) {
      // Tier 3: Low-end or explicit reduced motion preference
      setQuality({
        tier: 3,
        particleMultiplier: 0,
        dpr: 1,
        postProcessingEnabled: false,
      });
    } else if (isMobile) {
      // Tier 2: Mid-range (Mobile/Tablet with WebGL2)
      setQuality({
        tier: 2,
        particleMultiplier: 0.5,
        dpr: [1, 1.5],
        postProcessingEnabled: false, // Save battery/perf on mobile
      });
    } else {
      // Tier 1: High-end (Desktop)
      setQuality({
        tier: 1,
        particleMultiplier: 1,
        dpr: [1, 2],
        postProcessingEnabled: true,
      });
    }
  }, []);

  return quality;
}
