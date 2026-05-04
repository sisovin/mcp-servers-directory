"use client";

import { TrendingUp } from "lucide-react";
import { MCPServer, categories } from "@/lib/data";

interface TrendingStripProps {
  servers: MCPServer[];
}

export function TrendingStrip({ servers }: TrendingStripProps) {
  const trending = servers
    .filter((s) => s.trending)
    .sort((a, b) => (a.trendingRank || 99) - (b.trendingRank || 99));

  if (trending.length === 0) return null;

  return (
    <section className="px-6 mb-12">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-5 h-5 text-[#7C3AED]" />
          <h2 className="text-2xl md:text-[28px] font-bold text-white">
            Trending This Week
          </h2>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {trending.map((server) => {
            const category = categories.find((c) => c.id === server.category);
            return (
              <div
                key={server.id}
                className="group flex-shrink-0 w-[280px] glass-surface rounded-xl p-4 hover:border-[#7C3AED]/30 hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
              >
                <div className="flex items-start gap-3 mb-3">
                  {/* Rank Number */}
                  <span className="text-2xl font-extrabold text-[#7C3AED]/60 leading-none">
                    #{server.trendingRank}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-white truncate">{server.name}</h4>
                    {category && (
                      <span className="text-xs text-white/40">{category.name}</span>
                    )}
                  </div>
                </div>

                {/* Growth Indicator */}
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1 bg-white/[0.05] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#7C3AED] to-[#00E5C3] rounded-full"
                      style={{ width: `${Math.min((server.growthPercent || 0) / 2.5, 100)}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-[#10B981]">
                    +{server.growthPercent}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
