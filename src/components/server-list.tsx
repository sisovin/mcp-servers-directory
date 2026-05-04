"use client";

import { useState, useEffect } from "react";
import {
  LayoutGrid,
  List,
  ArrowUpDown,
  Star,
  Clock,
  Shield,
  ShieldCheck,
  ShieldAlert,
  SortAsc,
} from "lucide-react";
import { MCPServer, categories } from "@/lib/data";

type SortOption = "popular" | "recent" | "alpha" | "security";
type ViewMode = "grid" | "list";

interface ServerListProps {
  servers: MCPServer[];
  searchQuery: string;
  activeCategories: string[];
}

export function ServerList({ servers, searchQuery, activeCategories }: ServerListProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [sortBy, setSortBy] = useState<SortOption>("popular");

  // Load preference from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("mcp-view-mode");
    if (saved === "grid" || saved === "list") {
      setViewMode(saved);
    }
  }, []);

  const handleViewChange = (mode: ViewMode) => {
    setViewMode(mode);
    localStorage.setItem("mcp-view-mode", mode);
  };

  // Filter
  let filtered = servers;
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.sdkSupport.some((sdk) => sdk.toLowerCase().includes(q))
    );
  }
  if (activeCategories.length > 0) {
    filtered = filtered.filter((s) => activeCategories.includes(s.category));
  }

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case "popular":
        return b.stars - a.stars;
      case "recent":
        return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
      case "alpha":
        return a.name.localeCompare(b.name);
      case "security":
        const order = { verified: 0, community: 1, unverified: 2 };
        return order[a.securityStatus] - order[b.securityStatus];
      default:
        return 0;
    }
  });

  const sortOptions: { value: SortOption; label: string; icon: React.ElementType }[] = [
    { value: "popular", label: "Most Popular", icon: Star },
    { value: "recent", label: "Recently Updated", icon: Clock },
    { value: "alpha", label: "Alphabetical", icon: SortAsc },
    { value: "security", label: "Security Verified", icon: Shield },
  ];

  const SecurityIcon = ({ status }: { status: string }) => {
    if (status === "verified") return <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />;
    if (status === "community") return <Shield className="w-3.5 h-3.5 text-[#F59E0B]" />;
    return <ShieldAlert className="w-3.5 h-3.5 text-white/30" />;
  };

  return (
    <section className="px-6 mb-12">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <h2 className="text-2xl md:text-[28px] font-bold text-white">
            All Servers
            <span className="ml-3 text-sm font-normal text-white/40">
              {sorted.length} results
            </span>
          </h2>

          <div className="flex items-center gap-3">
            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4 text-white/40" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-[#161B22] border border-white/[0.08] rounded-lg text-sm text-white/70 px-3 py-2 focus:outline-none focus:glow-teal"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value} className="bg-[#161B22]">
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* View Toggle */}
            <div className="flex items-center bg-[#161B22] border border-white/[0.08] rounded-lg overflow-hidden">
              <button
                onClick={() => handleViewChange("grid")}
                className={`p-2 transition-colors ${viewMode === "grid" ? "bg-[#00E5C3]/10 text-[#00E5C3]" : "text-white/40 hover:text-white/60"}`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleViewChange("list")}
                className={`p-2 transition-colors ${viewMode === "list" ? "bg-[#00E5C3]/10 text-[#00E5C3]" : "text-white/40 hover:text-white/60"}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        {sorted.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-white/40 text-lg">No servers found matching your criteria.</p>
            <p className="text-white/25 text-sm mt-2">Try adjusting your search or filters.</p>
          </div>
        ) : viewMode === "list" ? (
          <div className="glass-surface rounded-xl overflow-hidden">
            {/* Table Header */}
            <div className="hidden lg:grid grid-cols-[2fr_1fr_1fr_1fr_1fr_1.5fr] gap-4 px-5 py-3 border-b border-white/[0.06] text-xs font-medium text-white/40 uppercase tracking-wider">
              <span>Name</span>
              <span>Category</span>
              <span>Popularity</span>
              <span>Last Updated</span>
              <span>Security</span>
              <span>SDK Support</span>
            </div>

            {/* Table Rows */}
            {sorted.map((server) => {
              const category = categories.find((c) => c.id === server.category);
              return (
                <div
                  key={server.id}
                  className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr_1.5fr] gap-2 lg:gap-4 px-5 py-4 border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors cursor-pointer group"
                >
                  {/* Name */}
                  <div>
                    <span className="text-sm font-semibold text-white group-hover:text-[#00E5C3] transition-colors">
                      {server.name}
                    </span>
                    <p className="text-xs text-white/40 mt-0.5 line-clamp-1 lg:hidden">
                      {server.description}
                    </p>
                  </div>

                  {/* Category */}
                  <div className="flex items-center">
                    <span className="text-xs px-2 py-0.5 rounded bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20">
                      {category?.name || server.category}
                    </span>
                  </div>

                  {/* Popularity */}
                  <div className="flex items-center gap-1 text-xs text-white/50">
                    <Star className="w-3 h-3 text-[#F59E0B]" />
                    {server.stars.toLocaleString()}
                  </div>

                  {/* Last Updated */}
                  <div className="flex items-center text-xs text-white/40">
                    {new Date(server.lastUpdated).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </div>

                  {/* Security */}
                  <div className="flex items-center gap-1">
                    <SecurityIcon status={server.securityStatus} />
                    <span className="text-xs text-white/40 capitalize">{server.securityStatus}</span>
                  </div>

                  {/* SDK Support */}
                  <div className="flex items-center flex-wrap gap-1">
                    {server.sdkSupport.map((sdk) => (
                      <span
                        key={sdk}
                        className="px-1.5 py-0.5 bg-white/[0.04] border border-white/[0.06] rounded text-[10px] font-mono-code text-white/45"
                      >
                        {sdk}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sorted.map((server) => {
              const category = categories.find((c) => c.id === server.category);
              return (
                <div
                  key={server.id}
                  className="glass-surface rounded-xl p-5 card-elevation hover:border-[#00E5C3]/20 hover:-translate-y-0.5 transition-all duration-150 cursor-pointer group"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-sm font-semibold text-white group-hover:text-[#00E5C3] transition-colors">
                      {server.name}
                    </h4>
                    <SecurityIcon status={server.securityStatus} />
                  </div>
                  <p className="text-[13px] text-white/45 line-clamp-2 mb-3">{server.description}</p>
                  {category && (
                    <span className="inline-block text-xs px-2 py-0.5 rounded bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20 mb-3">
                      {category.name}
                    </span>
                  )}
                  <div className="flex items-center gap-3 text-xs text-white/40">
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-[#F59E0B]" />
                      {server.stars.toLocaleString()}
                    </span>
                    <span>{new Date(server.lastUpdated).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
