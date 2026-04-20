"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { AssessmentQuestion } from "@/types";

interface QuestionCardProps {
  question: AssessmentQuestion;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  onAnswer: (index: number) => void;
  onNext: () => void;
  isLast: boolean;
}

const optionLabels = ["A", "B", "C", "D"];

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onAnswer,
  onNext,
  isLast,
}: QuestionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-2xl"
    >
      <div className="glass-card p-8">
        {/* Question */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-semibold px-2 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400">
              Question {questionNumber} of {totalQuestions}
            </span>
            <span className="text-xs font-medium px-2 py-1 rounded-full bg-surface-100 dark:bg-surface-700 text-surface-500 capitalize">
              {question.difficulty}
            </span>
          </div>
          <h2 className="text-xl font-semibold text-surface-900 dark:text-white leading-relaxed">
            {question.question}
          </h2>
        </div>

        {/* Options */}
        <div className="space-y-3 mb-8">
          {question.options.map((option, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onAnswer(index)}
              className={cn(
                "w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all duration-200",
                selectedAnswer === index
                  ? "border-brand-500 bg-brand-500/5 dark:bg-brand-500/10 shadow-lg shadow-brand-500/10"
                  : "border-surface-200 dark:border-surface-700 hover:border-surface-300 dark:hover:border-surface-600 hover:bg-surface-50 dark:hover:bg-surface-800/50"
              )}
            >
              <span
                className={cn(
                  "w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 transition-colors",
                  selectedAnswer === index
                    ? "bg-brand-500 text-white"
                    : "bg-surface-100 dark:bg-surface-800 text-surface-500"
                )}
              >
                {optionLabels[index]}
              </span>
              <span
                className={cn(
                  "text-base font-medium transition-colors",
                  selectedAnswer === index
                    ? "text-brand-700 dark:text-brand-300"
                    : "text-surface-700 dark:text-surface-300"
                )}
              >
                {option}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Next button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onNext}
          disabled={selectedAnswer === null}
          className={cn(
            "w-full py-4 rounded-xl font-semibold text-lg transition-all duration-200",
            selectedAnswer !== null
              ? "bg-gradient-to-r from-brand-600 to-purple-600 text-white shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40"
              : "bg-surface-100 dark:bg-surface-800 text-surface-400 cursor-not-allowed"
          )}
        >
          {isLast ? "See Results" : "Next Question"}
        </motion.button>
      </div>
    </motion.div>
  );
}
