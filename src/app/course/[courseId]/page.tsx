"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Award } from "lucide-react";
import { TopicIcon } from "@/components/shared/TopicIcon";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { getLevelLabel, getLevelColor, getModuleStatusIcon } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { CourseData } from "@/types";

export default function CourseOverviewPage() {
  const params = useParams();
  const courseId = params.courseId as string;
  const [course, setCourse] = useState<CourseData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/courses/${courseId}`)
      .then((r) => r.json())
      .then((data) => setCourse(data.course))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [courseId]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <SkeletonLoader variant="content" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 text-center">
        <p className="text-surface-400">Course not found</p>
      </div>
    );
  }

  const progress =
    course.totalModules > 0
      ? Math.round((course.completedModules / course.totalModules) * 100)
      : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Back */}
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 text-sm text-surface-500 hover:text-surface-900 dark:hover:text-white transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>

      {/* Course Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 mb-8"
      >
        <div className="flex items-start gap-5">
          <div className="w-16 h-16 rounded-2xl bg-brand-500/10 flex items-center justify-center shrink-0">
            <TopicIcon
              name={course.topic?.iconName || "BookOpen"}
              className="w-8 h-8 text-brand-500"
            />
          </div>

          <div className="flex-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-surface-900 dark:text-white mb-2">
              {course.topic?.name || course.customTopic}
            </h1>

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${getLevelColor(course.level)}`}>
                {getLevelLabel(course.level)}
              </span>
              <span className="text-sm text-surface-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {course.totalModules} modules
              </span>
              <span className="text-sm text-surface-400 flex items-center gap-1">
                <Award className="w-3.5 h-3.5" />
                {course.xpEarned} XP earned
              </span>
            </div>

            {/* Progress */}
            <div className="flex items-center gap-4">
              <div className="flex-1 h-3 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="h-full bg-gradient-to-r from-brand-500 to-purple-500 rounded-full"
                />
              </div>
              <span className="text-sm font-semibold text-surface-600 dark:text-surface-300 shrink-0">
                {progress}%
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Module List */}
      <h2 className="text-xl font-semibold text-surface-900 dark:text-white mb-4">
        Course Modules
      </h2>
      <div className="space-y-3">
        {course.modules
          .sort((a, b) => a.order - b.order)
          .map((module, index) => {
            const isAccessible = module.status !== "LOCKED";
            const isCompleted = module.status === "COMPLETED";

            return (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                {isAccessible ? (
                  <Link
                    href={`/course/${courseId}/module/${module.id}`}
                    className={cn(
                      "group glass-card p-5 flex items-center gap-4 hover:-translate-y-0.5 transition-all duration-200",
                      isCompleted && "border-emerald-500/30"
                    )}
                  >
                    <ModuleItem module={module} index={index} />
                  </Link>
                ) : (
                  <div className="glass-card p-5 flex items-center gap-4 opacity-50 cursor-not-allowed">
                    <ModuleItem module={module} index={index} />
                  </div>
                )}
              </motion.div>
            );
          })}
      </div>
    </div>
  );
}

function ModuleItem({ module, index }: { module: CourseData["modules"][0]; index: number }) {
  return (
    <>
      <div className={cn(
        "w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0",
        module.status === "COMPLETED"
          ? "bg-emerald-500/10"
          : module.status === "UNLOCKED"
          ? "bg-brand-500/10"
          : "bg-surface-200 dark:bg-surface-700"
      )}>
        {getModuleStatusIcon(module.status)}
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-surface-900 dark:text-white truncate">
          Module {module.order}: {module.title}
        </h3>
        <p className="text-sm text-surface-500 dark:text-surface-400 truncate mt-0.5">
          {module.summary}
        </p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {module.keyConcepts.length > 0 && (
          <span className="hidden sm:inline text-xs px-2 py-1 rounded-full bg-surface-100 dark:bg-surface-800 text-surface-400">
            {module.estimatedMinutes} min
          </span>
        )}
      </div>
    </>
  );
}
