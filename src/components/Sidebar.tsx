"use client";

import Link from "next/link";
import {
  Home,
  Flame,
  PlaySquare,
  Clock,
  ThumbsUp,
  ChevronRight,
  History,
  ListVideo,
  Music2,
  Gamepad2,
  Newspaper,
  Trophy,
  Lightbulb,
  Shirt,
  Podcast,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isExpanded: boolean;
}

const mainNavItems = [
  { icon: Home, label: "Home", active: true },
  { icon: PlaySquare, label: "Shorts" },
  { icon: ListVideo, label: "Subscriptions" },
];

const youItems = [
  { icon: History, label: "History" },
  { icon: ListVideo, label: "Playlists" },
  { icon: Clock, label: "Watch later" },
  { icon: ThumbsUp, label: "Liked videos" },
];

const subscriptions = [
  { name: "MrBeast", avatar: "https://yt3.ggpht.com/ytc/AIdro_mKKyaKOTDfsAAr8bDAuVGLdAYODYK-fvVcNWCKJGJHlw=s68-c-k-c0x00ffffff-no-rj" },
  { name: "Marques Brownlee", avatar: "https://yt3.ggpht.com/ytc/AIdro_kBdY8kyEZ1N4RbVJBqTjYH0CadL2oW6v7MLKP5Saqy8g=s68-c-k-c0x00ffffff-no-rj" },
  { name: "Veritasium", avatar: "https://yt3.ggpht.com/ytc/AIdro_mPMCjFEvTKrP4x_NTrqMXwDqCCVAra9AM9RcLflQ=s68-c-k-c0x00ffffff-no-rj" },
  { name: "Linus Tech Tips", avatar: "https://yt3.ggpht.com/Vy6KL7EM_apxPSxF0pPy5w_c87YDTOlBQo3MADZ0rmeOFi8fNrlSuAWm_HK7DLMZxWV8q3BJ=s68-c-k-c0x00ffffff-no-rj" },
  { name: "Mark Rober", avatar: "https://yt3.ggpht.com/ytc/AIdro_mxRE2ZxIkQyxVPKU0q3G6GfSMW93wK_jkVlGRBSA=s68-c-k-c0x00ffffff-no-rj" },
];

const exploreItems = [
  { icon: Flame, label: "Trending" },
  { icon: Music2, label: "Music" },
  { icon: Gamepad2, label: "Gaming" },
  { icon: Newspaper, label: "News" },
  { icon: Trophy, label: "Sports" },
  { icon: Lightbulb, label: "Learning" },
  { icon: Shirt, label: "Fashion & Beauty" },
  { icon: Podcast, label: "Podcasts" },
];

export function Sidebar({ isExpanded }: SidebarProps) {
  if (!isExpanded) {
    return (
      <aside className="fixed left-0 top-14 w-[72px] h-[calc(100vh-56px)] bg-[#0f0f0f] flex flex-col items-center py-1 z-40">
        {mainNavItems.map((item) => (
          <button
            key={item.label}
            type="button"
            className={cn(
              "flex flex-col items-center justify-center w-16 h-[74px] rounded-lg hover:bg-[#272727] transition-colors",
              item.active && "bg-transparent"
            )}
          >
            <item.icon className="h-6 w-6 mb-1.5" />
            <span className="text-[10px]">{item.label}</span>
          </button>
        ))}
        <button
          type="button"
          className="flex flex-col items-center justify-center w-16 h-[74px] rounded-lg hover:bg-[#272727] transition-colors"
        >
          <Avatar className="h-6 w-6 mb-1.5">
            <AvatarFallback className="bg-purple-600 text-white text-[10px]">
              U
            </AvatarFallback>
          </Avatar>
          <span className="text-[10px]">You</span>
        </button>
      </aside>
    );
  }

  return (
    <aside className="fixed left-0 top-14 w-[240px] h-[calc(100vh-56px)] bg-[#0f0f0f] z-40">
      <ScrollArea className="h-full">
        <div className="py-3 px-3">
          {/* Main Navigation */}
          <div className="space-y-1">
            {mainNavItems.map((item) => (
              <button
                key={item.label}
                type="button"
                className={cn(
                  "flex items-center gap-6 w-full px-3 py-2 rounded-lg hover:bg-[#272727] transition-colors text-sm",
                  item.active && "bg-[#272727] font-medium"
                )}
              >
                <item.icon className="h-6 w-6" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <Separator className="my-3 bg-[#272727]" />

          {/* You Section */}
          <div>
            <Link
              href="/profile"
              className="flex items-center gap-1 px-3 py-2 text-base font-medium hover:bg-[#272727] rounded-lg w-full"
            >
              You
              <ChevronRight className="h-4 w-4" />
            </Link>
            <div className="space-y-1">
              {youItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="flex items-center gap-6 w-full px-3 py-2 rounded-lg hover:bg-[#272727] transition-colors text-sm"
                >
                  <item.icon className="h-6 w-6" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <Separator className="my-3 bg-[#272727]" />

          {/* Subscriptions */}
          <div>
            <h3 className="px-3 py-2 text-base font-medium">Subscriptions</h3>
            <div className="space-y-1">
              {subscriptions.map((sub) => (
                <button
                  key={sub.name}
                  type="button"
                  className="flex items-center gap-6 w-full px-3 py-2 rounded-lg hover:bg-[#272727] transition-colors text-sm"
                >
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={sub.avatar} />
                    <AvatarFallback className="bg-purple-600 text-white text-xs">
                      {sub.name[0]}
                    </AvatarFallback>
                  </Avatar>
                  <span className="truncate">{sub.name}</span>
                </button>
              ))}
            </div>
          </div>

          <Separator className="my-3 bg-[#272727]" />

          {/* Explore */}
          <div>
            <h3 className="px-3 py-2 text-base font-medium">Explore</h3>
            <div className="space-y-1">
              {exploreItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="flex items-center gap-6 w-full px-3 py-2 rounded-lg hover:bg-[#272727] transition-colors text-sm"
                >
                  <item.icon className="h-6 w-6" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <Separator className="my-3 bg-[#272727]" />

          {/* Footer */}
          <div className="px-3 py-4 text-xs text-[#aaa] space-y-3">
            <div className="flex flex-wrap gap-x-2 gap-y-0.5">
              <span>About</span>
              <span>Press</span>
              <span>Copyright</span>
              <span>Contact us</span>
              <span>Creators</span>
              <span>Advertise</span>
              <span>Developers</span>
            </div>
            <div className="flex flex-wrap gap-x-2 gap-y-0.5">
              <span>Terms</span>
              <span>Privacy</span>
              <span>Policy & Safety</span>
              <span>How YouTube works</span>
              <span>Test new features</span>
            </div>
            <p className="text-[#717171] mt-4">© 2024 Google LLC</p>
          </div>
        </div>
      </ScrollArea>
    </aside>
  );
}
