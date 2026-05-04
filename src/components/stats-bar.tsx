"use client";

import { Server, Layers, Clock } from "lucide-react";

export function StatsBar() {
  const stats = [
    { icon: Server, label: "4,200+ Servers", color: "text-[#00E5C3]" },
    { icon: Layers, label: "38 Categories", color: "text-[#7C3AED]" },
    { icon: Clock, label: "Updated Daily", color: "text-[#F59E0B]" },
  ];

  return (
    <div className="px-6 mb-10 animate-fade-in-up" style={{ animationDelay: "240ms" }}>
      <div className="max-w-[1280px] mx-auto">
        <div className="flex items-center justify-center gap-0 glass-surface rounded-xl py-4 px-6">
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center">
              <div className="flex items-center gap-3 px-6">
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
                <span className="text-sm font-medium text-white/80">{stat.label}</span>
              </div>
              {i < stats.length - 1 && (
                <div className="w-px h-6 bg-white/[0.08]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
