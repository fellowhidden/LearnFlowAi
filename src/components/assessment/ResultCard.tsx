"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, TrendingUp, AlertCircle } from "lucide-react";
import { getLevelLabel, getLevelColor } from "@/lib/utils";
import { LEVEL_CONFIGS } from "@/lib/constants";
import type { AssessmentResult } from "@/types";
import { useEffect, useState } from "react";

interface ResultCardProps {
  result: AssessmentResult;
  topicName: string;
  onStartCourse: () => void;
}

export function ResultCard({ result, topicName, onStartCourse }: ResultCardProps) {
  const [showConfetti, setShowConfetti] = useState(true);
  const levelConfig = LEVEL_CONFIGS[result.level as keyof typeof LEVEL_CONFIGS];

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-lg"
    >
      {/* Confetti */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="confetti-piece w-2 h-2 rounded-sm"
              style={{
                left: `${Math.random() * 100}%`,
                backgroundColor: ["#4F46E5", "#8B5CF6", "#EC4899", "#F59E0B", "#10B981"][
                  Math.floor(Math.random() * 5)
                ],
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className="glass-card p-8 text-center">
        {/* Emoji */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="text-6xl mb-4"
        >
          {result.level === "ADVANCED" ? "🏆" : result.level === "INTERMEDIATE" ? "📚" : "🌱"}
        </motion.div>

        {/* Level badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border ${getLevelColor(result.level)}`}
          >
            <Sparkles className="w-4 h-4" />
            {getLevelLabel(result.level)}
          </span>
        </motion.div>

        {/* Score */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-4 mb-6"
        >
          <div className="text-4xl font-bold text-surface-900 dark:text-white">
            {result.score}%
          </div>
          <p className="text-sm text-surface-500 mt-1">Assessment Score</p>
        </motion.div>

        {/* Summary */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-surface-600 dark:text-surface-400 leading-relaxed mb-6"
        >
          {result.summary}
        </motion.p>

        {/* Strengths & Gaps */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-2 gap-4 mb-8"
        >
          {/* Strengths */}
          <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
            <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 text-sm font-semibold mb-2">
              <TrendingUp className="w-4 h-4" />
              Strengths
            </div>
            <div className="space-y-1">
              {result.strengths.map((strength, i) => (
                <p key={i} className="text-xs text-surface-600 dark:text-surface-400">
                  • {strength}
                </p>
              ))}
            </div>
          </div>

          {/* Gaps */}
          <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20">
            <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 text-sm font-semibold mb-2">
              <AlertCircle className="w-4 h-4" />
              To Learn
            </div>
            <div className="space-y-1">
              {result.gaps.map((gap, i) => (
                <p key={i} className="text-xs text-surface-600 dark:text-surface-400">
                  • {gap}
                </p>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onStartCourse}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-600 to-purple-600 text-white font-semibold text-lg shadow-xl shadow-brand-500/25 hover:shadow-brand-500/40 transition-all flex items-center justify-center gap-2"
        >
          Start Your Course
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>
    </motion.div>
  );
}
