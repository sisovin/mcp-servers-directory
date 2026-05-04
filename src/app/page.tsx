"use client";

import { useState, useCallback } from "react";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { StatsBar } from "@/components/stats-bar";
import { CategoryFilterRail } from "@/components/category-filter-rail";
import { FeaturedGrid } from "@/components/featured-grid";
import { TrendingStrip } from "@/components/trending-strip";
import { ServerList } from "@/components/server-list";
import { SecurityBanner } from "@/components/security-banner";
import { Footer } from "@/components/footer";
import { servers } from "@/lib/data";

export default function Page() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategories, setActiveCategories] = useState<string[]>([]);

  const handleToggleCategory = useCallback((categoryId: string) => {
    setActiveCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((c) => c !== categoryId)
        : [...prev, categoryId]
    );
  }, []);

  const handleCategoryClick = useCallback((categoryId: string) => {
    setActiveCategories((prev) =>
      prev.includes(categoryId) ? prev : [...prev, categoryId]
    );
    // Scroll to browse section
    document.getElementById("browse")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onCategoryClick={handleCategoryClick}
      />
      <StatsBar />
      <CategoryFilterRail
        activeCategories={activeCategories}
        onToggleCategory={handleToggleCategory}
      />
      <FeaturedGrid servers={servers} />
      <TrendingStrip servers={servers} />
      <ServerList
        servers={servers}
        searchQuery={searchQuery}
        activeCategories={activeCategories}
      />
      <SecurityBanner />
      <Footer />
    </div>
  );
}
