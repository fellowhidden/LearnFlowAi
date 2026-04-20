"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, RotateCcw, Trophy, XCircle, CheckCircle } from "lucide-react";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { LOADING_MESSAGES, QUIZ_PASS_THRESHOLD } from "@/lib/constants";
import { calculateQuizGrade, cn } from "@/lib/utils";
import type { QuizQuestion } from "@/types";
import { toast } from "sonner";

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.courseId as string;
  const moduleId = params.moduleId as string;

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [quizId, setQuizId] = useState<string>("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  // Results
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);

  useEffect(() => {
    loadQuiz();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleId]);

  const loadQuiz = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/quizzes/module/${moduleId}`);
      const data = await res.json();
      setQuizId(data.quizId);
      setQuestions(data.questions);
    } catch (error) {
      console.error("Failed to load quiz:", error);
      toast.error("Failed to load quiz");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectAnswer = (index: number) => {
    if (showFeedback) return;
    setSelectedAnswer(index);
  };

  const handleConfirmAnswer = () => {
    if (selectedAnswer === null) return;
    setShowFeedback(true);
    setAnswers([...answers, selectedAnswer]);
  };

  const handleNextQuestion = async () => {
    setShowFeedback(false);
    setSelectedAnswer(null);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Submit quiz
      try {
        const allAnswers = [...answers];
        const res = await fetch(`/api/quizzes/${quizId}/attempt`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ answers: allAnswers }),
        });
        const data = await res.json();
        setScore(data.score);
        setXpEarned(data.xpEarned);
        setShowResults(true);
      } catch {
        // Calculate locally
        const correct = answers.filter(
          (a, i) => a === questions[i]?.correctIndex
        ).length;
        setScore(Math.round((correct / questions.length) * 100));
        setShowResults(true);
      }
    }
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setAnswers([]);
    setShowResults(false);
    setScore(0);
    setXpEarned(0);
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <LoadingSpinner messages={LOADING_MESSAGES.quizGeneration} size="lg" />
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="glass-card p-8 text-center">
          <p className="text-surface-400">No quiz available yet</p>
        </div>
      </div>
    );
  }

  // Results screen
  if (showResults) {
    const { grade, color } = calculateQuizGrade(score);
    const passed = score >= QUIZ_PASS_THRESHOLD;

    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
        {/* Confetti for passing */}
        {passed && (
          <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
            {Array.from({ length: 40 }).map((_, i) => (
              <div
                key={i}
                className="confetti-piece w-2 h-2 rounded-sm"
                style={{
                  left: `${Math.random() * 100}%`,
                  backgroundColor: ["#4F46E5", "#10B981", "#F59E0B", "#EC4899"][
                    Math.floor(Math.random() * 4)
                  ],
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${2 + Math.random() * 2}s`,
                }}
              />
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <div className="glass-card p-8 text-center">
            <div className="text-6xl mb-4">{passed ? "🎉" : "📖"}</div>

            {/* Score circle */}
            <div className="relative w-32 h-32 mx-auto mb-6">
              <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-surface-200 dark:text-surface-700"
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke={passed ? "#10B981" : "#EF4444"}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${(score / 100) * 327} 327`}
                  initial={{ strokeDasharray: "0 327" }}
                  animate={{ strokeDasharray: `${(score / 100) * 327} 327` }}
                  transition={{ duration: 1, delay: 0.3 }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-surface-900 dark:text-white">
                  {score}%
                </span>
                <span className={`text-lg font-bold ${color}`}>{grade}</span>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-surface-900 dark:text-white mb-2">
              {passed ? "Great job!" : "Keep Learning!"}
            </h2>
            <p className="text-surface-500 dark:text-surface-400 mb-6">
              {passed
                ? `You passed with ${score}%! ${xpEarned > 0 ? `+${xpEarned} XP earned` : ""}`
                : `You scored ${score}%. You need ${QUIZ_PASS_THRESHOLD}% to pass.`}
            </p>

            <div className="flex flex-col gap-3">
              {passed ? (
                <button
                  onClick={() => router.push(`/course/${courseId}`)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 to-purple-600 text-white font-semibold shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 transition-all flex items-center justify-center gap-2"
                >
                  Continue Course
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleRetry}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 to-purple-600 text-white font-semibold shadow-lg shadow-brand-500/25 transition-all flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Try Again
                </button>
              )}
              <button
                onClick={() => router.push(`/course/${courseId}/module/${moduleId}`)}
                className="w-full py-3 rounded-xl border border-surface-200 dark:border-surface-700 text-surface-600 dark:text-surface-400 font-medium hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors"
              >
                Back to Module
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Quiz question screen
  const question = questions[currentIndex];
  const isCorrect = showFeedback && selectedAnswer === question.correctIndex;

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-12">
      {/* Progress */}
      <div className="w-full max-w-2xl mb-8">
        <div className="flex items-center justify-between text-sm text-surface-400 mb-2">
          <span>Question {currentIndex + 1} of {questions.length}</span>
          <span>{Math.round(((currentIndex) / questions.length) * 100)}%</span>
        </div>
        <div className="h-2 bg-surface-200 dark:bg-surface-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-brand-500 to-purple-500 rounded-full"
            animate={{ width: `${((currentIndex) / questions.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          className="w-full max-w-2xl"
        >
          <div className="glass-card p-8">
            <h2 className="text-xl font-semibold text-surface-900 dark:text-white mb-6 leading-relaxed">
              {question.question}
            </h2>

            <div className="space-y-3 mb-6">
              {question.options.map((option, index) => {
                let optionState = "default";
                if (showFeedback) {
                  if (index === question.correctIndex) optionState = "correct";
                  else if (index === selectedAnswer) optionState = "wrong";
                } else if (index === selectedAnswer) {
                  optionState = "selected";
                }

                return (
                  <motion.button
                    key={index}
                    whileHover={!showFeedback ? { scale: 1.01 } : {}}
                    whileTap={!showFeedback ? { scale: 0.99 } : {}}
                    onClick={() => handleSelectAnswer(index)}
                    disabled={showFeedback}
                    className={cn(
                      "w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all duration-200",
                      optionState === "selected" && "border-brand-500 bg-brand-500/5",
                      optionState === "correct" && "border-emerald-500 bg-emerald-500/10",
                      optionState === "wrong" && "border-red-500 bg-red-500/10 animate-shake",
                      optionState === "default" && "border-surface-200 dark:border-surface-700 hover:border-surface-300 dark:hover:border-surface-600"
                    )}
                  >
                    <span className={cn(
                      "w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold shrink-0",
                      optionState === "correct" && "bg-emerald-500 text-white",
                      optionState === "wrong" && "bg-red-500 text-white",
                      optionState === "selected" && "bg-brand-500 text-white",
                      optionState === "default" && "bg-surface-100 dark:bg-surface-800 text-surface-500"
                    )}>
                      {optionState === "correct" ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : optionState === "wrong" ? (
                        <XCircle className="w-5 h-5" />
                      ) : (
                        ["A", "B", "C", "D"][index]
                      )}
                    </span>
                    <span className="font-medium text-surface-700 dark:text-surface-300">
                      {option}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Feedback explanation */}
            {showFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "p-4 rounded-xl border mb-6",
                  isCorrect
                    ? "bg-emerald-500/5 border-emerald-500/20"
                    : "bg-red-500/5 border-red-500/20"
                )}
              >
                <p className={cn(
                  "text-sm font-semibold mb-1",
                  isCorrect ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
                )}>
                  {isCorrect ? "Correct! ✨" : "Not quite 🤔"}
                </p>
                <p className="text-sm text-surface-600 dark:text-surface-400">
                  {question.explanation}
                </p>
              </motion.div>
            )}

            {/* Action button */}
            {!showFeedback ? (
              <button
                onClick={handleConfirmAnswer}
                disabled={selectedAnswer === null}
                className={cn(
                  "w-full py-4 rounded-xl font-semibold text-lg transition-all",
                  selectedAnswer !== null
                    ? "bg-gradient-to-r from-brand-600 to-purple-600 text-white shadow-lg shadow-brand-500/25"
                    : "bg-surface-100 dark:bg-surface-800 text-surface-400 cursor-not-allowed"
                )}
              >
                Check Answer
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-600 to-purple-600 text-white font-semibold text-lg shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 transition-all flex items-center justify-center gap-2"
              >
                {currentIndex < questions.length - 1 ? (
                  <>
                    Next Question
                    <ArrowRight className="w-5 h-5" />
                  </>
                ) : (
                  <>
                    See Results
                    <Trophy className="w-5 h-5" />
                  </>
                )}
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
