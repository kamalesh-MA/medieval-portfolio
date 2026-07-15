"use client";

import Link from "next/link";
import { Terminal, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-white/[0.04] bg-black/60 backdrop-blur-sm font-rajdhani py-8 px-6 mt-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Branding copyright */}
        <div className="flex items-center space-x-2 text-gray-500 text-xs">
          <Terminal className="w-4 h-4 text-highlight-cyan animate-pulse" />
          <span>© {new Date().getFullYear()} KAMALESH G. ALL RIGS SECURED.</span>
        </div>

        {/* Console diagnostics details */}
        <div className="flex items-center space-x-6 text-[10px] tracking-widest text-gray-600 font-mono">
          <span>PORTAL: SECURE</span>
          <span className="hidden sm:inline">FRAME: 60FPS_LOCKED</span>
          <span className="hidden sm:inline">WEBGL: EN_OK</span>
        </div>

        {/* Scroll back up trigger */}
        <button
          onClick={scrollToTop}
          className="flex items-center space-x-1.5 px-3 py-1.5 border border-white/5 hover:border-highlight-cyan/20 hover:bg-highlight-cyan/5 text-[10px] tracking-widest font-orbitron font-bold text-gray-500 hover:text-highlight-cyan transition-all rounded-sm cursor-pointer"
        >
          <span>ASCEND LINK</span>
          <ArrowUp className="w-3 h-3 animate-bounce" />
        </button>

      </div>
    </footer>
  );
}
