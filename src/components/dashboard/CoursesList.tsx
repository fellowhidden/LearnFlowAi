"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { TopicIcon } from "@/components/shared/TopicIcon";
import { getLevelLabel, getLevelColor } from "@/lib/utils";
import type { CourseData } from "@/types";

interface CoursesListProps {
  courses: CourseData[];
}

export function CoursesList({ courses }: CoursesListProps) {
  if (courses.length === 0) {
    return (
      <div className="glass-card p-8 text-center">
        <p className="text-surface-400 mb-4">No courses yet</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-medium hover:bg-brand-700 transition-colors"
        >
          Start Learning
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {courses.map((course, index) => {
        const progress =
          course.totalModules > 0
            ? Math.round((course.completedModules / course.totalModules) * 100)
            : 0;

        return (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Link
              href={`/course/${course.id}`}
              className="group glass-card p-5 flex items-center gap-4 hover:-translate-y-0.5 transition-all duration-200"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center shrink-0">
                <TopicIcon
                  name={course.topic?.iconName || "BookOpen"}
                  className="w-6 h-6 text-brand-500"
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-surface-900 dark:text-white truncate">
                  {course.topic?.name || course.customTopic || "Course"}
                </h3>
                <div className="flex items-center gap-3 mt-1">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${getLevelColor(course.level)}`}>
                    {getLevelLabel(course.level)}
                  </span>
                  <span className="text-xs text-surface-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {course.completedModules}/{course.totalModules} modules
                  </span>
                </div>

                {/* Progress bar */}
                <div className="mt-2 h-1.5 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-500 to-purple-500 rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Progress percentage */}
              <div className="text-right shrink-0">
                <span className="text-lg font-bold text-surface-900 dark:text-white">
                  {progress}%
                </span>
                <ArrowRight className="w-4 h-4 text-surface-300 group-hover:text-brand-500 transition-colors mt-1 ml-auto" />
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
