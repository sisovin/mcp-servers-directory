"use client";

import { Search } from "lucide-react";
import { categories } from "@/lib/data";

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onCategoryClick: (categoryId: string) => void;
}

export function HeroSection({ searchQuery, onSearchChange, onCategoryClick }: HeroSectionProps) {
  const quickCategories = categories.slice(0, 6);

  return (
    <section className="pt-32 pb-12 px-6">
      <div className="max-w-[1280px] mx-auto text-center">
        {/* Headline */}
        <h1
          className="text-5xl md:text-[64px] font-extrabold text-white leading-[1.1] mb-4 animate-fade-in-up"
          style={{ animationDelay: "0ms" }}
        >
          Discover{" "}
          <span className="text-[#00E5C3]">MCP Servers</span>
        </h1>

        {/* Subheadline */}
        <p
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 animate-fade-in-up"
          style={{ animationDelay: "60ms" }}
        >
          The definitive registry for Model Context Protocol servers — find the right connector for your AI agent stack.
        </p>

        {/* Search Bar */}
        <div
          className="max-w-2xl mx-auto mb-8 animate-fade-in-up"
          style={{ animationDelay: "120ms" }}
        >
          <div className="relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 group-focus-within:text-[#00E5C3] transition-colors" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search servers, categories, or SDKs..."
              className="w-full pl-14 pr-6 py-4 bg-[#161B22]/90 border border-white/[0.08] rounded-xl text-base text-white placeholder:text-white/35 focus:outline-none focus:glow-teal transition-all duration-200 backdrop-blur-sm"
            />
            {!searchQuery && (
              <span className="absolute right-5 top-1/2 -translate-y-1/2 text-white/20 text-sm font-mono-code hidden sm:block">
                <span className="animate-blink">|</span>
              </span>
            )}
          </div>
        </div>

        {/* Tag Chips */}
        <div
          className="flex flex-wrap justify-center gap-2 animate-fade-in-up"
          style={{ animationDelay: "180ms" }}
        >
          {quickCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryClick(cat.id)}
              className="px-4 py-2 bg-[#161B22] border border-white/[0.08] rounded-full text-sm text-white/60 hover:text-[#00E5C3] hover:border-[#00E5C3]/30 transition-all duration-150"
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
