import { education } from "@/lib/content";

export default function EducationStrip() {
  return (
    <section id="education" className="relative w-full py-20 bg-lab-navy border-t border-panel/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-20 w-full z-10">
        <span className="font-mono text-[10px] text-bio-blue tracking-[0.25em] uppercase block mb-10 opacity-70">
          [ 07 // ACADEMIC FOUNDATION ]
        </span>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
          {education.map((edu, idx) => (
            <div key={idx} className="flex flex-col border-l border-panel/60 pl-4">
              <span className="font-mono text-xs text-bio-blue mb-3">
                {edu.year}
              </span>
              <h4 className="font-sora text-sm font-bold text-ink mb-2 leading-tight">
                {edu.degree}
              </h4>
              <p className="font-sans text-xs text-ink-dim leading-relaxed">
                {edu.institution}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
