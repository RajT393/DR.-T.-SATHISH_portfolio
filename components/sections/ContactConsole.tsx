"use client";

import { FormEvent } from "react";

export default function ContactConsole() {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form submitted");
    // Placeholder handler for now
  };

  return (
    <section
      id="contact"
      className="relative flex min-h-screen w-full flex-col justify-center items-center py-24 bg-lab-navy"
    >
      {/* Scanline pattern overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, #000 2px, #000 4px)"
        }}
      />

      <div className="max-w-4xl mx-auto px-6 md:px-20 w-full z-10 grid md:grid-cols-2 gap-16">
        <div>
          <span className="font-mono text-[10px] text-bio-blue tracking-[0.25em] uppercase mb-4 block">
            [ SECURE CHANNEL ]
          </span>
          <h2 className="font-sora text-3xl md:text-5xl font-bold text-ink mb-6">
            Open a Channel
          </h2>
          <p className="font-sans text-ink-dim text-sm leading-relaxed mb-10 max-w-sm">
            For biosimilar process characterization, upstream development strategy, 
            regulatory-readiness, or research collaboration — reach out directly.
          </p>
          
          <div className="flex flex-col gap-6 font-mono text-xs text-ink-dim border-l border-panel/30 pl-4">
            <div>
              <span className="uppercase tracking-widest block text-teal mb-1 opacity-70">Location</span>
              <span className="text-ink">Hyderabad, Telangana, India</span>
            </div>
            <div>
              <span className="uppercase tracking-widest block text-teal mb-1 opacity-70">Email</span>
              <a href="mailto:satish.tadikamalla@gmail.com" className="text-ink hover:text-bio-blue transition-colors">
                satish.tadikamalla@gmail.com
              </a>
            </div>
            <div>
              <span className="uppercase tracking-widest block text-teal mb-1 opacity-70">Phone</span>
              <span className="text-ink">+91 96760 67478</span>
            </div>
            <div>
              <span className="uppercase tracking-widest block text-teal mb-1 opacity-70">Languages</span>
              <span className="text-ink">English, Telugu, Hindi, Tamil</span>
            </div>
          </div>
        </div>

        <div className="flex items-center">
          <form 
            onSubmit={handleSubmit}
            className="w-full flex flex-col gap-4 border border-panel/40 bg-panel/10 p-6 rounded-sm backdrop-blur-sm"
          >
            <div className="font-mono text-[9px] uppercase tracking-widest text-ink-dim mb-2 border-b border-panel/30 pb-2">
              Transmission Setup
            </div>
            
            <div className="flex flex-col gap-1">
              <label htmlFor="name" className="font-mono text-[10px] uppercase tracking-widest text-teal">Name</label>
              <input 
                type="text" 
                id="name" 
                required
                className="bg-void/50 border border-panel/50 p-3 font-sans text-sm text-ink outline-none focus:border-bio-blue transition-colors rounded-sm"
              />
            </div>
            
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="font-mono text-[10px] uppercase tracking-widest text-teal">Email</label>
              <input 
                type="email" 
                id="email" 
                required
                className="bg-void/50 border border-panel/50 p-3 font-sans text-sm text-ink outline-none focus:border-bio-blue transition-colors rounded-sm"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="message" className="font-mono text-[10px] uppercase tracking-widest text-teal">Message</label>
              <textarea 
                id="message" 
                rows={4}
                required
                className="bg-void/50 border border-panel/50 p-3 font-sans text-sm text-ink outline-none focus:border-bio-blue transition-colors rounded-sm resize-none"
              />
            </div>

            <button 
              type="submit"
              className="mt-4 font-mono text-xs tracking-widest uppercase py-4 border border-teal text-teal hover:bg-teal hover:text-void transition-colors duration-300 rounded-sm font-bold"
            >
              Transmit Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
