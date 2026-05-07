"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { CategoryChips } from "@/components/CategoryChips";
import { VideoCard } from "@/components/VideoCard";
import { mockVideos } from "@/data/videos";

export default function Home() {
  const [sidebarExpanded, setSidebarExpanded] = useState(true);

  const toggleSidebar = () => {
    setSidebarExpanded(!sidebarExpanded);
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      {/* Header */}
      <Header onMenuClick={toggleSidebar} />

      {/* Sidebar */}
      <Sidebar isExpanded={sidebarExpanded} />

      {/* Main Content */}
      <main
        className={`pt-14 transition-all duration-200 ${
          sidebarExpanded ? "ml-[240px]" : "ml-[72px]"
        }`}
      >
        {/* Category Chips */}
        <CategoryChips />

        {/* Video Grid */}
        <div className="px-4 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
            {mockVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
