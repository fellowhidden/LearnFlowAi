"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Award, BookOpen, Flame, Zap, Crown } from "lucide-react";
import { getXPLevel, formatXP, getLevelLabel, getLevelColor } from "@/lib/utils";
import { BadgeGrid } from "@/components/dashboard/BadgeGrid";
import type { UserProfileData } from "@/types";

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/user/profile")
      .then((r) => r.json())
      .then(setProfile)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="glass-card p-8 animate-pulse">
          <div className="w-20 h-20 rounded-full bg-surface-200 dark:bg-surface-700 mx-auto mb-4" />
          <div className="h-6 w-40 bg-surface-200 dark:bg-surface-700 rounded mx-auto mb-2" />
          <div className="h-4 w-60 bg-surface-200 dark:bg-surface-700 rounded mx-auto" />
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8 text-center">
        <p className="text-surface-400">Failed to load profile</p>
      </div>
    );
  }

  const xpLevel = getXPLevel(profile.xp);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 text-center mb-8"
      >
        {/* Avatar */}
        <div className="relative inline-block mb-4">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-3xl font-bold text-white shadow-xl shadow-brand-500/25">
            {profile.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              profile.name?.charAt(0).toUpperCase() || "?"
            )}
          </div>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white text-xs font-bold border-3 border-white dark:border-surface-800">
            {xpLevel.level}
          </div>
        </div>

        <h1 className="text-2xl font-bold text-surface-900 dark:text-white mb-1">
          {profile.name}
        </h1>
        <p className="text-surface-400 mb-4">{profile.email}</p>

        {/* XP Level */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-sm font-semibold mb-4">
          <Crown className="w-4 h-4" />
          {xpLevel.title} — Level {xpLevel.level}
        </div>

        {/* XP Progress */}
        <div className="max-w-xs mx-auto">
          <div className="flex justify-between text-xs text-surface-400 mb-1">
            <span>{formatXP(profile.xp)} XP</span>
            <span>{formatXP(xpLevel.nextLevelXP)} XP</span>
          </div>
          <div className="h-2.5 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${xpLevel.progress}%` }}
              transition={{ duration: 1 }}
              className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full"
            />
          </div>
        </div>
      </motion.div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-5 text-center"
        >
          <Zap className="w-6 h-6 text-amber-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-surface-900 dark:text-white">
            {formatXP(profile.xp)}
          </div>
          <p className="text-xs text-surface-400">Total XP</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-5 text-center"
        >
          <Flame className="w-6 h-6 text-orange-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-surface-900 dark:text-white">
            {profile.streak}
          </div>
          <p className="text-xs text-surface-400">Day Streak</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-5 text-center"
        >
          <BookOpen className="w-6 h-6 text-brand-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-surface-900 dark:text-white">
            {profile.coursesCount}
          </div>
          <p className="text-xs text-surface-400">Courses</p>
        </motion.div>
      </div>

      {/* Badges */}
      <h2 className="text-xl font-semibold text-surface-900 dark:text-white mb-4 flex items-center gap-2">
        <Award className="w-5 h-5 text-amber-500" />
        Badges
      </h2>
      <BadgeGrid badges={profile.badges} />
    </div>
  );
}
