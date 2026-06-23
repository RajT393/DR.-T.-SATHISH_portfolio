"use client";

import React, { useEffect } from "react";
import { initScroll, startRafLoop, destroyScroll } from "@/lib/gsap";

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

export default function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    // Initialize Lenis scroll tracking and proxy it to GSAP ScrollTrigger
    initScroll();

    // Start requestAnimationFrame ticks
    startRafLoop();

    return () => {
      // Cleanup event listeners and destroy Lenis instances on unmount
      destroyScroll();
    };
  }, []);

  return <>{children}</>;
}
