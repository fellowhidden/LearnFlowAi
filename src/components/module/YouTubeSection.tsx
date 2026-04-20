"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, ExternalLink } from "lucide-react";
import { VideoCard } from "./VideoCard";
import type { YouTubeVideoData } from "@/types";

interface YouTubeSectionProps {
  videos: YouTubeVideoData[];
}

export function YouTubeSection({ videos }: YouTubeSectionProps) {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="mt-12"
    >
      <h2 className="text-2xl font-bold text-surface-900 dark:text-white mb-1 flex items-center gap-2">
        <Play className="w-6 h-6 text-red-500" />
        Watch & Learn
      </h2>
      <p className="text-sm text-surface-400 mb-6">
        Curated educational videos for this module
      </p>

      {/* Active video player */}
      {activeVideo && (
        <div className="mb-6 rounded-2xl overflow-hidden shadow-2xl">
          <div className="relative pt-[56.25%]">
            <iframe
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {/* Video grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {videos.map((video) => (
          <VideoCard
            key={video.videoId}
            video={video}
            isActive={activeVideo === video.videoId}
            onPlay={() =>
              setActiveVideo(
                activeVideo === video.videoId ? null : video.videoId
              )
            }
          />
        ))}
      </div>
    </motion.div>
  );
}
