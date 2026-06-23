"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { publications } from "@/lib/content";
import JournalSpine from "@/components/ui/JournalSpine";

export default function PublicationsSection() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [dragConstraint, setDragConstraint] = useState(0);

  useEffect(() => {
    if (carouselRef.current) {
      setDragConstraint(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
    }
    
    // Update constraint on resize
    const handleResize = () => {
      if (carouselRef.current) {
        setDragConstraint(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section id="publications" className="relative flex flex-col py-28 border-y border-panel/30">
      <div className="max-w-7xl mx-auto px-6 md:px-20 w-full mb-12">
        <span className="font-mono text-[10px] text-bio-blue tracking-[0.25em] uppercase">
          [ 05 // LITERATURE ]
        </span>
        <h2 className="font-sora text-3xl md:text-5xl font-bold tracking-tight text-ink mt-4 leading-tight">
          Publication Index
        </h2>
        <p className="font-sans text-sm text-ink-dim mt-4 max-w-xl leading-relaxed">
          Select peer-reviewed research advancing the fields of bioprocess engineering, 
          metabolic modeling, and artificial intelligence in biotechnology.
        </p>
      </div>

      <div className="pl-6 md:pl-20 overflow-hidden cursor-grab active:cursor-grabbing">
        <motion.div
          ref={carouselRef}
          className="flex gap-6 pr-6 md:pr-20"
          drag="x"
          dragConstraints={{ right: 0, left: -dragConstraint }}
          whileTap={{ cursor: "grabbing" }}
        >
          {publications.map((pub, idx) => (
            <JournalSpine key={idx} publication={pub} />
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-20 w-full mt-10 text-center">
        <p className="font-mono text-[10px] text-ink-dim uppercase tracking-widest border border-panel/40 inline-block px-4 py-2 rounded-sm bg-panel/10">
          + 40 additional peer-reviewed publications · 3 books · 3 book chapters
        </p>
      </div>
    </section>
  );
}
