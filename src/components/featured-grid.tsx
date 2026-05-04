"use client";

import { MCPServer } from "@/lib/data";
import { ServerCard } from "@/components/server-card";

interface FeaturedGridProps {
  servers: MCPServer[];
}

export function FeaturedGrid({ servers }: FeaturedGridProps) {
  const featured = servers.filter((s) => s.featured).slice(0, 4);

  if (featured.length === 0) return null;

  return (
    <section className="px-6 mb-12" id="browse">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-[28px] font-bold text-white">
            Featured Servers
          </h2>
          <span className="text-sm text-white/40">Hand-picked by the community</span>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-auto">
          {featured[0] && (
            <div className="lg:col-span-1 lg:row-span-2">
              <ServerCard server={featured[0]} size="large" />
            </div>
          )}
          {featured.slice(1).map((server) => (
            <ServerCard key={server.id} server={server} />
          ))}
        </div>
      </div>
    </section>
  );
}
