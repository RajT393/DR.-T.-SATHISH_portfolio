import { awards } from "@/lib/content";
import AwardMedallion from "@/components/ui/AwardMedallion";

export default function RecognitionSection() {
  return (
    <section id="recognition" className="relative flex flex-col justify-center py-28 bg-void">
      <div className="max-w-4xl mx-auto px-6 md:px-20 w-full z-10">
        <div className="mb-16 text-center">
          <span className="font-mono text-[10px] text-[#d8b673] tracking-[0.25em] uppercase">
            [ 06 // HONORS & AWARDS ]
          </span>
          <h2 className="font-sora text-3xl md:text-5xl font-bold tracking-tight text-ink mt-4 leading-tight">
            Recognition
          </h2>
          <p className="font-sans text-sm text-ink-dim mt-4 max-w-xl mx-auto leading-relaxed">
            Acknowledged by international and national bodies for innovations in 
            bioprocess scale-up and downstream yield optimization.
          </p>
        </div>

        <div className="flex flex-col border-t border-panel/30">
          {awards.map((award, idx) => (
            <AwardMedallion key={idx} award={award} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
