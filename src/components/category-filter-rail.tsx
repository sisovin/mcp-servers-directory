"use client";

import {
  Database,
  Container,
  DollarSign,
  Globe,
  Brain,
  MessageSquare,
  Cloud,
  Shield,
  BarChart3,
  HardDrive,
  Search,
  Activity,
} from "lucide-react";
import { categories } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  Database,
  Container,
  DollarSign,
  Globe,
  Brain,
  MessageSquare,
  Cloud,
  Shield,
  BarChart3,
  HardDrive,
  Search,
  Activity,
};

interface CategoryFilterRailProps {
  activeCategories: string[];
  onToggleCategory: (categoryId: string) => void;
}

export function CategoryFilterRail({ activeCategories, onToggleCategory }: CategoryFilterRailProps) {
  return (
    <section className="px-6 mb-10">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => {
            const Icon = iconMap[cat.icon] || Database;
            const isActive = activeCategories.includes(cat.id);
            return (
              <button
                key={cat.id}
                onClick={() => onToggleCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-180 border ${
                  isActive
                    ? "bg-[#00E5C3]/10 text-[#00E5C3] border-[#00E5C3]/40 glow-teal-subtle"
                    : "bg-[#161B22] text-white/60 border-white/[0.06] hover:text-white/80 hover:border-white/[0.12]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {cat.name}
                <span className={`text-xs ${isActive ? "text-[#00E5C3]/70" : "text-white/30"}`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
