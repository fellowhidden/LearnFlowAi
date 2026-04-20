"use client";

import { motion } from "framer-motion";
import { Flame, Zap, BookOpen, Award } from "lucide-react";
import { formatXP, getXPLevel } from "@/lib/utils";

interface StatsOverviewProps {
  xp: number;
  streak: number;
  coursesInProgress: number;
  coursesCompleted: number;
}

export function StatsOverview({ xp, streak, coursesInProgress, coursesCompleted }: StatsOverviewProps) {
  const xpLevel = getXPLevel(xp);

  const stats = [
    {
      icon: Zap,
      label: "Total XP",
      value: formatXP(xp),
      subtitle: `${xpLevel.title} (Level ${xpLevel.level})`,
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
      progress: xpLevel.progress,
    },
    {
      icon: Flame,
      label: "Day Streak",
      value: streak.toString(),
      subtitle: streak > 0 ? "Keep it going! 🔥" : "Start today!",
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
    {
      icon: BookOpen,
      label: "In Progress",
      value: coursesInProgress.toString(),
      subtitle: "active courses",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      icon: Award,
      label: "Completed",
      value: coursesCompleted.toString(),
      subtitle: "courses finished",
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="glass-card p-5"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-10 h-10 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <span className="text-sm font-medium text-surface-500 dark:text-surface-400">
              {stat.label}
            </span>
          </div>

          <div className="text-2xl font-bold text-surface-900 dark:text-white">
            {stat.value}
          </div>
          <p className="text-xs text-surface-400 mt-1">{stat.subtitle}</p>

          {stat.progress !== undefined && (
            <div className="mt-3 h-1.5 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${stat.progress}%` }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full"
              />
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
