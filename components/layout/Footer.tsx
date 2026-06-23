"use client";

import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-panel/20 bg-void py-8 z-10 relative">
      <div className="mx-auto flex flex-col items-center justify-between gap-4 px-6 md:flex-row md:px-12 max-w-7xl">
        <div className="font-mono text-[10px] tracking-widest text-ink-dim uppercase">
          © {currentYear} THE SATHISH INSTITUTE. ALL RIGHTS RESERVED.
        </div>
        <div className="font-mono text-[10px] tracking-widest text-ink-dim uppercase">
          [ DEPT OF BIOPROCESS ENGINEERING · EST. 2026 ]
        </div>
      </div>
    </footer>
  );
}
