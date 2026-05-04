"use client";

import { Shield, ExternalLink } from "lucide-react";

export function SecurityBanner() {
  return (
    <section className="px-6 mb-12">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex items-center gap-4 px-6 py-4 bg-[#F59E0B]/[0.05] border border-[#F59E0B]/20 rounded-xl">
          <Shield className="w-5 h-5 text-[#F59E0B] flex-shrink-0" />
          <p className="text-sm text-white/70 flex-1">
            <span className="text-[#F59E0B] font-medium">Security Notice:</span>{" "}
            Always verify MCP server permissions before granting access to your AI agents.
            Review our security best practices guide.
          </p>
          <a
            href="#security-guide"
            className="flex items-center gap-1 text-sm text-[#F59E0B] hover:text-[#F59E0B]/80 font-medium whitespace-nowrap transition-colors"
          >
            Learn More
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
