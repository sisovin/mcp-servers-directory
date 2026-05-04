"use client";

import { Star, GitFork, Shield, ShieldCheck, ShieldAlert, Copy, ExternalLink } from "lucide-react";
import { MCPServer, categories } from "@/lib/data";
import { useState } from "react";

interface ServerCardProps {
  server: MCPServer;
  size?: "large" | "normal";
}

export function ServerCard({ server, size = "normal" }: ServerCardProps) {
  const [copied, setCopied] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const category = categories.find((c) => c.id === server.category);

  const handleCopy = () => {
    navigator.clipboard.writeText(server.installCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const SecurityBadge = () => {
    const badgeProps = {
      verified: { icon: ShieldCheck, color: "text-[#10B981]", bg: "bg-[#10B981]/10", label: "Verified" },
      community: { icon: Shield, color: "text-[#F59E0B]", bg: "bg-[#F59E0B]/10", label: "Community" },
      unverified: { icon: ShieldAlert, color: "text-white/40", bg: "bg-white/[0.05]", label: "Unverified" },
    }[server.securityStatus];

    const Icon = badgeProps.icon;

    return (
      <div className="relative">
        <div
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium ${badgeProps.bg} ${badgeProps.color}`}
        >
          <Icon className="w-3 h-3" />
          {badgeProps.label}
        </div>
        {showTooltip && (
          <div className="absolute bottom-full left-0 mb-2 px-3 py-2 bg-[#1C2128] border border-white/[0.1] rounded-lg text-xs text-white/80 whitespace-nowrap z-50 shadow-xl">
            {server.securityStatus === "verified" && `Verified — Last audited ${server.securityAuditDays} days ago`}
            {server.securityStatus === "community" && `Community Verified — Last audited ${server.securityAuditDays} days ago`}
            {server.securityStatus === "unverified" && "Not yet audited"}
            <div className="absolute -bottom-1 left-4 w-2 h-2 bg-[#1C2128] border-r border-b border-white/[0.1] rotate-45" />
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className={`group relative glass-surface rounded-xl p-5 card-elevation hover:border-[#00E5C3]/20 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(0,229,195,0.08)] transition-all duration-150 ${
        size === "large" ? "row-span-2 flex flex-col justify-between" : ""
      }`}
    >
      {/* Header */}
      <div className="mb-3">
        <div className="flex items-start justify-between mb-2">
          <h3 className={`font-bold text-white ${size === "large" ? "text-xl" : "text-base"}`}>
            {server.name}
          </h3>
          <SecurityBadge />
        </div>
        <p className={`text-white/50 leading-relaxed ${size === "large" ? "text-sm" : "text-[13px]"}`}>
          {server.description}
        </p>
      </div>

      {/* Category Badge */}
      {category && (
        <div className="mb-3">
          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20">
            {category.name}
          </span>
        </div>
      )}

      {/* Stats */}
      <div className="flex items-center gap-4 mb-3">
        <div className="flex items-center gap-1 text-white/50 text-xs">
          <Star className="w-3 h-3 text-[#F59E0B]" />
          <span>{server.stars.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1 text-white/50 text-xs">
          <GitFork className="w-3 h-3" />
          <span>{server.forks.toLocaleString()}</span>
        </div>
      </div>

      {/* SDK Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {server.sdkSupport.map((sdk) => (
          <span
            key={sdk}
            className="px-2 py-0.5 bg-white/[0.04] border border-white/[0.06] rounded text-[11px] font-mono-code text-white/50"
          >
            {sdk}
          </span>
        ))}
      </div>

      {/* Hover Actions */}
      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#00E5C3]/10 text-[#00E5C3] text-xs font-medium rounded-md border border-[#00E5C3]/20 hover:bg-[#00E5C3]/20 transition-colors"
        >
          <Copy className="w-3 h-3" />
          {copied ? "Copied!" : "Copy Install"}
        </button>
        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white/[0.05] text-white/70 text-xs font-medium rounded-md border border-white/[0.08] hover:text-white hover:bg-white/[0.08] transition-colors">
          <ExternalLink className="w-3 h-3" />
          View Details
        </button>
      </div>
    </div>
  );
}
