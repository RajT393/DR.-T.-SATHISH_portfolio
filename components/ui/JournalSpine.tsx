import { Publication } from "@/lib/content";

interface JournalSpineProps {
  publication: Publication;
}

export default function JournalSpine({ publication }: JournalSpineProps) {
  return (
    <div className="relative flex flex-col h-72 w-64 md:w-80 flex-shrink-0 border border-panel/60 bg-panel/10 rounded-sm p-6 group cursor-grab active:cursor-grabbing backdrop-blur-sm overflow-hidden hover:bg-panel/20 transition-colors duration-300">
      {/* Glowing spine accent */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-teal opacity-70 group-hover:opacity-100 group-hover:shadow-[0_0_15px_rgba(43,224,196,0.6)] transition-all duration-300" />
      
      {/* Journal info */}
      <div className="flex-1 flex flex-col justify-end">
        <h4 className="font-mono text-xs text-teal uppercase tracking-widest mb-4">
          {publication.journal}
        </h4>
        <p className="font-sans text-ink leading-relaxed text-sm">
          {publication.title}
        </p>
      </div>
    </div>
  );
}
