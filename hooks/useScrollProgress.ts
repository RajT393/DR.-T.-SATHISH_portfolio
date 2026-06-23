"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Returns a normalized 0–1 value representing how far the page
 * has been scrolled, driven by GSAP ScrollTrigger (which reads
 * Lenis' virtual scroll position via the scrollerProxy).
 */
export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Wait a tick for GSAP + Lenis to be fully initialized
    const t = setTimeout(() => {
      const trigger = ScrollTrigger.create({
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });

      return () => {
        trigger.kill();
      };
    }, 100);

    return () => clearTimeout(t);
  }, []);

  return progress;
}
