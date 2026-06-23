"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface StatCounterProps {
  endValue: number;
  suffix?: string;
  label: string;
}

export default function StatCounter({ endValue, suffix = "", label }: StatCounterProps) {
  const [value, setValue] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!containerRef.current) return;
    
    // We start from a reasonable baseline if the end value is a year like 2008
    const startValue = endValue > 2000 ? 1990 : 0;
    const obj = { val: startValue };
    setValue(startValue);
    
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: endValue,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          once: true,
        },
        onUpdate: () => {
          setValue(Math.floor(obj.val));
        }
      });
    });
    
    return () => ctx.revert();
  }, [endValue]);

  return (
    <div ref={containerRef} className="flex flex-col gap-1">
      <div className="font-sora text-4xl md:text-5xl font-bold text-teal">
        {value}{suffix}
      </div>
      <div className="font-mono text-[10px] text-ink-dim uppercase tracking-widest">
        {label}
      </div>
    </div>
  );
}
