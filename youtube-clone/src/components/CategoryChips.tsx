"use client";

import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const categories = [
  "All",
  "Music",
  "Gaming",
  "Live",
  "News",
  "Sports",
  "Mixes",
  "Recently uploaded",
  "Watched",
  "New to you",
  "Comedy",
  "Cooking",
  "Nature",
  "Technology",
  "Science",
  "Podcasts",
  "Lofi",
  "Fashion",
  "Cars",
  "Travel",
];

export function CategoryChips() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      const newScrollLeft =
        direction === "left"
          ? scrollRef.current.scrollLeft - scrollAmount
          : scrollRef.current.scrollLeft + scrollAmount;

      scrollRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  return (
    <div className="relative flex items-center bg-[#0f0f0f] sticky top-14 z-30 py-3">
      {/* Left Gradient & Arrow */}
      {showLeftArrow && (
        <div className="absolute left-0 z-10 flex items-center">
          <div className="bg-gradient-to-r from-[#0f0f0f] via-[#0f0f0f] to-transparent w-24 h-full absolute left-0" />
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full hover:bg-[#272727] relative z-10 ml-2"
            onClick={() => scroll("left")}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
        </div>
      )}

      {/* Chips Container */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-3 overflow-x-auto hide-scrollbar px-4"
      >
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            onClick={() => setActiveCategory(category)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors",
              activeCategory === category
                ? "bg-white text-black"
                : "bg-[#272727] text-white hover:bg-[#3d3d3d]"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Right Gradient & Arrow */}
      {showRightArrow && (
        <div className="absolute right-0 z-10 flex items-center">
          <div className="bg-gradient-to-l from-[#0f0f0f] via-[#0f0f0f] to-transparent w-24 h-full absolute right-0" />
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full hover:bg-[#272727] relative z-10 mr-2"
            onClick={() => scroll("right")}
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      )}
    </div>
  );
}
