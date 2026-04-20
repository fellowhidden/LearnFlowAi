"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import Link from "next/link";
import { StatsOverview } from "@/components/dashboard/StatsOverview";
import { CoursesList } from "@/components/dashboard/CoursesList";
import { BadgeGrid } from "@/components/dashboard/BadgeGrid";
import { WeeklyChart } from "@/components/dashboard/WeeklyChart";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import type { DashboardData } from "@/types";

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/user/dashboard")
      .then((r) => r.json())
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SkeletonLoader variant="card" count={3} className="grid-cols-3" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-surface-900 dark:text-white">
          Welcome back{data?.user?.name ? `, ${data.user.name.split(" ")[0]}` : ""} 👋
        </h1>
        <p className="text-surface-500 dark:text-surface-400 mt-1">
          Continue your learning journey
        </p>
      </motion.div>

      {/* Stats */}
      <StatsOverview
        xp={data?.user?.xp || 0}
        streak={data?.user?.streak || 0}
        coursesInProgress={data?.inProgressCourses?.length || 0}
        coursesCompleted={data?.completedCourses?.length || 0}
      />

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        {/* Left: Courses */}
        <div className="lg:col-span-2 space-y-8">
          {/* In Progress */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-surface-900 dark:text-white">
                Continue Learning
              </h2>
              <Link
                href="/"
                className="flex items-center gap-1.5 text-sm font-medium text-brand-600 dark:text-brand-400 hover:text-brand-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                New Course
              </Link>
            </div>
            <CoursesList courses={data?.inProgressCourses || []} />
          </div>

          {/* Completed */}
          {data?.completedCourses && data.completedCourses.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-surface-900 dark:text-white mb-4">
                Completed Courses
              </h2>
              <CoursesList courses={data.completedCourses} />
            </div>
          )}
        </div>

        {/* Right: Sidebar */}
        <div className="space-y-6">
          <WeeklyChart data={data?.weeklyProgress || []} />
          <BadgeGrid badges={data?.recentBadges || []} />
        </div>
      </div>
    </div>
  );
}
