"use client";

import { MoreVertical } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export interface Video {
  id: string;
  thumbnail: string;
  title: string;
  channel: {
    name: string;
    avatar: string;
  };
  views: string;
  timestamp: string;
  duration: string;
}

interface VideoCardProps {
  video: Video;
}

export function VideoCard({ video }: VideoCardProps) {
  return (
    <div className="group cursor-pointer">
      {/* Thumbnail */}
      <div className="relative aspect-video rounded-xl overflow-hidden bg-[#272727]">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
        />
        {/* Duration Badge */}
        <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs font-medium px-1 py-0.5 rounded">
          {video.duration}
        </div>
      </div>

      {/* Video Info */}
      <div className="flex gap-3 mt-3">
        {/* Channel Avatar */}
        <Avatar className="h-9 w-9 flex-shrink-0">
          <AvatarImage src={video.channel.avatar} />
          <AvatarFallback className="bg-purple-600 text-white text-sm">
            {video.channel.name[0]}
          </AvatarFallback>
        </Avatar>

        {/* Video Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-medium leading-5 line-clamp-2 text-[#f1f1f1]">
              {video.title}
            </h3>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 hover:bg-[#272727] flex-shrink-0 -mr-2"
            >
              <MoreVertical className="h-5 w-5" />
            </Button>
          </div>
          <p className="text-sm text-[#aaa] mt-1 hover:text-[#f1f1f1]">
            {video.channel.name}
          </p>
          <p className="text-sm text-[#aaa]">
            {video.views} views · {video.timestamp}
          </p>
        </div>
      </div>
    </div>
  );
}
