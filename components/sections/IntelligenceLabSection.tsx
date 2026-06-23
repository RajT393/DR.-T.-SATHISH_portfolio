"use client";

import StatCounter from "@/components/ui/StatCounter";

export default function IntelligenceLabSection() {
  const doeTools = ["SAS-JMP", "Design Expert", "MODDE", "Minitab", "MATLAB", "Python"];

  return (
    <section
      id="intelligence"
      className="relative flex min-h-screen w-full flex-col justify-center bg-lab-navy/40 border-t border-panel/30 py-28 backdrop-blur-[2px]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-20 w-full grid md:grid-cols-2 gap-16 items-center z-10">
        <div className="h-80 rounded-md flex items-center justify-center p-6 text-center">
          {/* Empty spacer for Neural Net Scene to show through. The canvas is fixed in background. */}
        </div>
        
        <div>
          <span className="font-mono text-[10px] text-bio-blue tracking-[0.25em] uppercase">
            [ 04 // INTELLIGENCE LAB ]
          </span>
          <h2 className="font-sora text-3xl md:text-5xl font-bold tracking-tight text-ink mt-4 mb-6 leading-tight">
            Neural Net <span className="text-teal">Optimization</span>
          </h2>
          <p className="font-sans text-ink-dim leading-relaxed mb-6">
            Pioneering the use of Artificial Neural Networks coupled with Genetic Algorithms (ANN-GA) 
            since 2008. By navigating multi-dimensional process spaces, we move beyond human heuristics 
            to find mathematically optimal nutrient feed rates and agitation cycles.
          </p>
          <div className="font-mono text-xs border-l-2 border-bio-blue pl-4 py-2 text-bio-blue mb-8">
            Published in Journal of Applied Microbiology, Bioresource Technology, 
            and BioMed Research International.
          </div>
          
          <div className="mb-10">
            <h3 className="font-mono text-[10px] text-ink-dim tracking-widest uppercase mb-3">
              DoE & AI Tool Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {doeTools.map(tool => (
                <span key={tool} className="font-mono text-[10px] tracking-wider uppercase px-3 py-1 border border-teal/30 text-teal bg-teal/5 rounded-sm">
                  {tool}
                </span>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <StatCounter endValue={2008} label="First ANN-GA Publication" />
            <StatCounter endValue={14} suffix="+" label="Years Industry Experience" />
            <StatCounter endValue={4} label="Stat/AI Platforms Mastered" />
          </div>
        </div>
      </div>
    </section>
  );
}
