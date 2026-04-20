"use client";

import Image from "next/image";
import { Play, Clock, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import type { YouTubeVideoData } from "@/types";

interface VideoCardProps {
  video: YouTubeVideoData;
  isActive: boolean;
  onPlay: () => void;
}

export function VideoCard({ video, isActive, onPlay }: VideoCardProps) {
  return (
    <button
      onClick={onPlay}
      className={cn(
        "group text-left rounded-xl overflow-hidden border transition-all duration-200 hover:-translate-y-0.5",
        isActive
          ? "border-brand-500 shadow-lg shadow-brand-500/20"
          : "border-surface-200 dark:border-surface-700 hover:border-surface-300 dark:hover:border-surface-600"
      )}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video bg-surface-200 dark:bg-surface-800">
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Play className="w-5 h-5 text-white ml-0.5" />
          </div>
        </div>
        {video.duration && (
          <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-white text-xs font-medium flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {video.duration}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <h4 className="text-sm font-medium text-surface-900 dark:text-white line-clamp-2 leading-snug">
          {video.title}
        </h4>
        <p className="text-xs text-surface-400 mt-1 flex items-center gap-1">
          {video.channelName}
          <ExternalLink className="w-3 h-3" />
        </p>
      </div>
    </button>
  );
}
