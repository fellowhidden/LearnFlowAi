"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle, PenLine, ChevronLeft, ChevronRight } from "lucide-react";
import { ModuleContent } from "@/components/module/ModuleContent";
import { YouTubeSection } from "@/components/module/YouTubeSection";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { LOADING_MESSAGES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { ModuleData, YouTubeVideoData, CourseData } from "@/types";
import { toast } from "sonner";

export default function ModulePage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.courseId as string;
  const moduleId = params.moduleId as string;

  const [module, setModule] = useState<ModuleData | null>(null);
  const [course, setCourse] = useState<CourseData | null>(null);
  const [videos, setVideos] = useState<YouTubeVideoData[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [completing, setCompleting] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleId]);

  const loadData = async () => {
    setLoading(true);
    try {
      // Load course
      const courseRes = await fetch(`/api/courses/${courseId}`);
      const courseData = await courseRes.json();
      setCourse(courseData.course);

      // Load module (may trigger content generation)
      const moduleRes = await fetch(`/api/modules/${moduleId}`);
      const moduleData = await moduleRes.json();

      if (moduleData.generating) {
        setGenerating(true);
        // Poll for content
        pollForContent();
      } else {
        setModule(moduleData.module);
        setGenerating(false);
      }

      // Load YouTube videos
      fetch(`/api/resources/youtube?moduleId=${moduleId}`)
        .then((r) => r.json())
        .then((data) => setVideos(data.videos || []))
        .catch(() => {});
    } catch (error) {
      console.error("Failed to load module:", error);
    } finally {
      setLoading(false);
    }
  };

  const pollForContent = async () => {
    let attempts = 0;
    const maxAttempts = 30;
    const interval = setInterval(async () => {
      attempts++;
      try {
        const res = await fetch(`/api/modules/${moduleId}`);
        const data = await res.json();
        if (data.module?.content || attempts >= maxAttempts) {
          setModule(data.module);
          setGenerating(false);
          clearInterval(interval);
        }
      } catch {
        if (attempts >= maxAttempts) {
          setGenerating(false);
          clearInterval(interval);
        }
      }
    }, 2000);
  };

  const handleComplete = async () => {
    setCompleting(true);
    try {
      const res = await fetch(`/api/modules/${moduleId}/complete`, {
        method: "POST",
      });
      const data = await res.json();

      if (data.success) {
        toast.success(`Module completed! +${data.xpEarned} XP`);
        setModule((prev) => prev ? { ...prev, status: "COMPLETED" } : prev);

        if (data.nextModuleId) {
          // Navigate to next module after a delay
          setTimeout(() => {
            router.push(`/course/${courseId}/module/${data.nextModuleId}`);
          }, 1500);
        }
      }
    } catch {
      toast.error("Failed to complete module");
    } finally {
      setCompleting(false);
    }
  };

  // Find adjacent modules
  const sortedModules = course?.modules?.sort((a, b) => a.order - b.order) || [];
  const currentIndex = sortedModules.findIndex((m) => m.id === moduleId);
  const prevModule = currentIndex > 0 ? sortedModules[currentIndex - 1] : null;
  const nextModule = currentIndex < sortedModules.length - 1 ? sortedModules[currentIndex + 1] : null;

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8">
        <SkeletonLoader variant="content" />
      </div>
    );
  }

  if (generating) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <LoadingSpinner messages={LOADING_MESSAGES.moduleContent} size="lg" />
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Sidebar */}
      <aside
        className={cn(
          "hidden lg:flex flex-col w-72 border-r border-surface-200 dark:border-surface-700/50 bg-surface-50/50 dark:bg-surface-900/50 transition-all duration-300 shrink-0",
          !sidebarOpen && "w-0 overflow-hidden"
        )}
      >
        <div className="p-4 border-b border-surface-200 dark:border-surface-700/50">
          <Link
            href={`/course/${courseId}`}
            className="flex items-center gap-2 text-sm text-surface-500 hover:text-surface-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Course Overview
          </Link>
        </div>
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {sortedModules.map((m) => (
            <Link
              key={m.id}
              href={`/course/${courseId}/module/${m.id}`}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all",
                m.id === moduleId
                  ? "bg-brand-500/10 text-brand-600 dark:text-brand-400 font-medium"
                  : m.status === "LOCKED"
                  ? "text-surface-400 cursor-not-allowed"
                  : "text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800"
              )}
            >
              <span className="text-base">
                {m.status === "COMPLETED" ? "✅" : m.status === "UNLOCKED" ? "📖" : "🔒"}
              </span>
              <span className="truncate">
                {m.order}. {m.title}
              </span>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Sidebar toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="hidden lg:flex fixed left-[272px] top-1/2 -translate-y-1/2 z-10 w-6 h-12 bg-surface-200 dark:bg-surface-700 rounded-r-lg items-center justify-center hover:bg-surface-300 dark:hover:bg-surface-600 transition-colors"
        style={{ left: sidebarOpen ? "288px" : "0px" }}
      >
        {sidebarOpen ? (
          <ChevronLeft className="w-4 h-4 text-surface-500" />
        ) : (
          <ChevronRight className="w-4 h-4 text-surface-500" />
        )}
      </button>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 sm:px-8 py-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-surface-400 mb-6">
            <Link href={`/course/${courseId}`} className="hover:text-surface-600 transition-colors">
              {course?.topic?.name || course?.customTopic}
            </Link>
            <span>/</span>
            <span className="text-surface-600 dark:text-surface-300">
              Module {module?.order}: {module?.title}
            </span>
          </div>

          {/* Module header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-surface-900 dark:text-white mb-3">
              {module?.title}
            </h1>
            <p className="text-surface-500 dark:text-surface-400 mb-4">
              {module?.summary}
            </p>

            {/* Key concepts */}
            {module?.keyConcepts && module.keyConcepts.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {module.keyConcepts.map((concept) => (
                  <span
                    key={concept}
                    className="text-xs font-medium px-3 py-1.5 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20"
                  >
                    {concept}
                  </span>
                ))}
              </div>
            )}
          </motion.div>

          {/* Content */}
          {module?.content && <ModuleContent content={module.content} />}

          {/* YouTube Videos */}
          {videos.length > 0 && (
            <YouTubeSection videos={videos} />
          )}

          {/* Quiz CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 mb-6"
          >
            <Link
              href={`/course/${courseId}/module/${moduleId}/quiz`}
              className="glass-card p-6 flex items-center gap-4 hover:-translate-y-0.5 transition-all duration-200 group"
            >
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
                <PenLine className="w-6 h-6 text-purple-500" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-surface-900 dark:text-white">
                  Test Your Knowledge
                </h3>
                <p className="text-sm text-surface-400">
                  Take a 10-question quiz on this module
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-surface-300 group-hover:text-purple-500 transition-colors" />
            </Link>
          </motion.div>

          {/* Complete / Navigation */}
          <div className="flex items-center justify-between gap-4 mt-8 pb-12">
            {prevModule ? (
              <Link
                href={`/course/${courseId}/module/${prevModule.id}`}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-surface-500 hover:text-surface-900 dark:hover:text-white hover:bg-surface-100 dark:hover:bg-surface-800 transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Link>
            ) : (
              <div />
            )}

            {module?.status !== "COMPLETED" && (
              <button
                onClick={handleComplete}
                disabled={completing}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all disabled:opacity-50"
              >
                <CheckCircle className="w-5 h-5" />
                {completing ? "Completing..." : "Mark as Complete"}
              </button>
            )}

            {nextModule && nextModule.status !== "LOCKED" ? (
              <Link
                href={`/course/${courseId}/module/${nextModule.id}`}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-brand-600 dark:text-brand-400 hover:bg-brand-500/10 transition-all"
              >
                Next Module
                <ChevronRight className="w-4 h-4" />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
