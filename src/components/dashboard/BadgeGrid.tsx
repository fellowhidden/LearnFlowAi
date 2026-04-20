"use client";

import { motion } from "framer-motion";
import { TopicIcon } from "@/components/shared/TopicIcon";
import type { BadgeData } from "@/types";

interface BadgeGridProps {
  badges: BadgeData[];
}

export function BadgeGrid({ badges }: BadgeGridProps) {
  return (
    <div className="glass-card p-5">
      <h3 className="font-semibold text-surface-900 dark:text-white mb-4">
        Badges Earned
      </h3>

      {badges.length === 0 ? (
        <p className="text-sm text-surface-400 text-center py-4">
          Complete modules and quizzes to earn badges! 🏅
        </p>
      ) : (
        <div className="grid grid-cols-4 gap-3">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center gap-1.5 group"
              title={`${badge.name}: ${badge.description}`}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400/20 to-orange-500/20 border border-amber-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                <TopicIcon name={badge.iconName} className="w-5 h-5 text-amber-500" />
              </div>
              <span className="text-[10px] font-medium text-surface-500 dark:text-surface-400 text-center leading-tight">
                {badge.name}
              </span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
