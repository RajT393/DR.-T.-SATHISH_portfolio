"use client";

import React, { useEffect, useState } from "react";
import { useSpring, animated, to } from "@react-spring/web";

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);

  // Trailing ring spring API
  const [ringStyle, ringApi] = useSpring(() => ({
    x: -100,
    y: -100,
    config: { mass: 0.5, tension: 180, friction: 18 },
  }));

  // Inner dot spring API
  const [dotStyle, dotApi] = useSpring(() => ({
    x: -100,
    y: -100,
    config: { mass: 0.1, tension: 350, friction: 25 },
  }));

  useEffect(() => {
    setMounted(true);
    // Add global class to hide default cursor
    document.body.classList.add("cursor-none-active");

    const handlePointerMove = (e: PointerEvent) => {
      const { clientX, clientY } = e;
      // Centering calculations:
      // Dot diameter is 8px -> offset by -4px
      // Ring diameter is 32px -> offset by -16px
      dotApi.start({ x: clientX - 4, y: clientY - 4 });
      ringApi.start({ x: clientX - 16, y: clientY - 16 });
    };

    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      document.body.classList.remove("cursor-none-active");
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [dotApi, ringApi]);

  if (!mounted) return null;

  return (
    <>
      {/* Outer trailing ring */}
      <animated.div
        style={{
          transform: to([ringStyle.x, ringStyle.y], (x, y) => `translate3d(${x}px, ${y}px, 0)`),
        }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-8 w-8 rounded-full border border-teal/60 mix-blend-difference"
      />
      {/* Inner dot */}
      <animated.div
        style={{
          transform: to([dotStyle.x, dotStyle.y], (x, y) => `translate3d(${x}px, ${y}px, 0)`),
        }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-2 w-2 rounded-full bg-bio-blue mix-blend-difference"
      />
    </>
  );
}
