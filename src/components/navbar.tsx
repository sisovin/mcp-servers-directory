"use client";

import { useState } from "react";
import { Zap, Menu, X } from "lucide-react";
import { SubmitPanel } from "@/components/submit-panel";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass-surface border-b border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#00E5C3]/10 flex items-center justify-center glow-teal-subtle">
              <Zap className="w-4 h-4 text-[#00E5C3]" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              MCP<span className="text-[#00E5C3]">Hub</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#browse" className="text-sm text-white/70 hover:text-[#00E5C3] transition-colors duration-150">
              Browse
            </a>
            <a href="#submit" className="text-sm text-white/70 hover:text-[#00E5C3] transition-colors duration-150">
              Submit
            </a>
            <a href="#docs" className="text-sm text-white/70 hover:text-[#00E5C3] transition-colors duration-150">
              Docs
            </a>
            <a href="#status" className="text-sm text-white/70 hover:text-[#00E5C3] transition-colors duration-150">
              Status
            </a>
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSubmitOpen(true)}
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#00E5C3] text-[#0D1117] text-sm font-semibold rounded-lg hover:bg-[#00E5C3]/90 transition-all duration-150 hover:shadow-[0_0_20px_rgba(0,229,195,0.3)]"
            >
              Submit Server
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-white/70 hover:text-white"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/[0.06] px-6 py-4 space-y-3">
            <a href="#browse" className="block text-sm text-white/70 hover:text-[#00E5C3]">Browse</a>
            <a href="#submit" className="block text-sm text-white/70 hover:text-[#00E5C3]">Submit</a>
            <a href="#docs" className="block text-sm text-white/70 hover:text-[#00E5C3]">Docs</a>
            <a href="#status" className="block text-sm text-white/70 hover:text-[#00E5C3]">Status</a>
            <button
              onClick={() => { setIsSubmitOpen(true); setIsMenuOpen(false); }}
              className="w-full px-4 py-2 bg-[#00E5C3] text-[#0D1117] text-sm font-semibold rounded-lg"
            >
              Submit Server
            </button>
          </div>
        )}
      </nav>

      <SubmitPanel isOpen={isSubmitOpen} onClose={() => setIsSubmitOpen(false)} />
    </>
  );
}
