"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { specimens } from "@/lib/content";
import SpecimenCard from "@/components/ui/SpecimenCard";

export default function MoleculeWallSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !cardsRef.current) return;

    const cards = cardsRef.current.querySelectorAll(".specimen-card");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40, rotateX: 10 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="molecules"
      className="relative flex min-h-screen w-full flex-col justify-center py-28"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-20 w-full z-10">
        <div className="mb-16">
          <span className="font-mono text-[10px] text-bio-blue tracking-[0.25em] uppercase">
            [ 03 // MOLECULE WALL ]
          </span>
          <h2 className="font-sora text-3xl md:text-5xl font-bold tracking-tight text-ink mt-4 leading-tight">
            Specimen Portfolio
          </h2>
          <p className="font-sans text-sm text-ink-dim mt-4 max-w-xl leading-relaxed">
            A selection of complex biological entities engineered, optimized, and 
            scaled from bench-top screening to industrial commercial manufacturing.
          </p>
        </div>

        <div 
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {specimens.map((specimen, idx) => (
            <SpecimenCard key={idx} specimen={specimen} />
          ))}
        </div>
      </div>
    </section>
  );
}
