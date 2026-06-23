"use client";

import React from "react";

export default function Nav() {
  const navItems = [
    { label: "Vessel", href: "#vessel" },
    { label: "Process", href: "#process" },
    { label: "Scales", href: "#scales" },
    { label: "Molecules", href: "#molecules" },
    { label: "Intelligence", href: "#intelligence" },
    { label: "Archive", href: "#archive" },
    { label: "Recognition", href: "#recognition" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 z-40 w-full border-b border-panel/20 bg-void/80 py-4 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12">
        <a href="#" className="font-sora text-sm font-bold tracking-wider text-teal transition-colors duration-300 hover:text-bio-blue">
          DR. T. SATHISH
        </a>
        
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="font-mono text-[10px] font-medium uppercase tracking-widest text-ink-dim transition-colors duration-300 hover:text-bio-blue"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Small badge for status indicator */}
        <div className="flex items-center space-x-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-teal"></span>
          </span>
          <span className="font-mono text-[9px] uppercase tracking-wider text-ink-dim">
            SYSTEM ONLINE
          </span>
        </div>
      </div>
    </header>
  );
}
