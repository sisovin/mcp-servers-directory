"use client";

import { Zap, Github, BookOpen, FileText } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] mt-12">
      <div className="max-w-[1280px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#00E5C3]/10 flex items-center justify-center">
                <Zap className="w-4 h-4 text-[#00E5C3]" />
              </div>
              <span className="text-lg font-bold text-white">
                MCP<span className="text-[#00E5C3]">Hub</span>
              </span>
            </div>
            <p className="text-sm text-white/40 max-w-sm leading-relaxed">
              The open directory for Model Context Protocol servers. Powering the next generation of AI agent integrations with 4,200+ verified connectors.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-3">
              <li>
                <a href="#docs" className="flex items-center gap-2 text-sm text-white/50 hover:text-[#00E5C3] transition-colors">
                  <BookOpen className="w-3.5 h-3.5" />
                  Documentation
                </a>
              </li>
              <li>
                <a href="#github" className="flex items-center gap-2 text-sm text-white/50 hover:text-[#00E5C3] transition-colors">
                  <Github className="w-3.5 h-3.5" />
                  GitHub
                </a>
              </li>
              <li>
                <a href="#submit" className="flex items-center gap-2 text-sm text-white/50 hover:text-[#00E5C3] transition-colors">
                  <FileText className="w-3.5 h-3.5" />
                  Submit a Server
                </a>
              </li>
            </ul>
          </div>

          {/* Status */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Ecosystem</h4>
            <ul className="space-y-3">
              <li className="text-sm text-white/50">
                <span className="inline-block w-2 h-2 rounded-full bg-[#10B981] mr-2" />
                All systems operational
              </li>
              <li className="text-sm text-white/50">4,200+ servers indexed</li>
              <li className="text-sm text-white/50">38 categories</li>
              <li className="text-sm text-white/50">Updated daily</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © 2024 MCPHub. Open-source directory for the MCP ecosystem.
          </p>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="text-xs text-white/30 hover:text-white/50 transition-colors">
              Privacy
            </a>
            <a href="#terms" className="text-xs text-white/30 hover:text-white/50 transition-colors">
              Terms
            </a>
            <a href="#status" className="text-xs text-white/30 hover:text-white/50 transition-colors">
              Status
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
