"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAssessmentStore } from "@/stores/assessment-store";
import { QuestionCard } from "@/components/assessment/QuestionCard";
import { ProgressIndicator } from "@/components/assessment/ProgressIndicator";
import { ResultCard } from "@/components/assessment/ResultCard";
import { LoadingSpinner } from "@/components/shared/LoadingSpinner";
import { LOADING_MESSAGES } from "@/lib/constants";

export default function AssessmentPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const slug = params.slug as string;
  const isCustom = searchParams.get("custom") === "true";
  const customName = searchParams.get("name") || slug;

  const {
    questions, currentIndex, answers, isLoading, isEvaluating, result,
    setQuestions, setAnswer, nextQuestion, setLoading, setEvaluating,
    setResult, setTopic, reset,
  } = useAssessmentStore();

  const [error, setError] = useState<string | null>(null);

  const topicName = isCustom
    ? decodeURIComponent(customName)
    : slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

  // Generate questions on mount
  useEffect(() => {
    reset();
    setTopic(slug, topicName);
    generateQuestions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  const generateQuestions = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/assessment/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topicSlug: slug,
          customTopic: isCustom ? topicName : undefined,
        }),
      });

      if (!response.ok) throw new Error("Failed to generate questions");

      const data = await response.json();
      setQuestions(data.questions);
    } catch (err) {
      setError("Failed to generate assessment. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = useCallback(
    (answerIndex: number) => {
      setAnswer(currentIndex, answerIndex);
    },
    [currentIndex, setAnswer]
  );

  const handleNext = useCallback(async () => {
    if (currentIndex < questions.length - 1) {
      nextQuestion();
    } else {
      // Submit for evaluation
      setEvaluating(true);
      try {
        const response = await fetch("/api/assessment/evaluate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            topicSlug: slug,
            customTopic: isCustom ? topicName : undefined,
            questions,
            answers,
          }),
        });

        if (!response.ok) throw new Error("Failed to evaluate");

        const data = await response.json();
        setResult(data);
      } catch (err) {
        setError("Failed to evaluate assessment. Please try again.");
        console.error(err);
      } finally {
        setEvaluating(false);
      }
    }
  }, [currentIndex, questions, answers, slug, isCustom, topicName, nextQuestion, setEvaluating, setResult]);

  const handleStartCourse = async () => {
    if (!result) return;

    try {
      const response = await fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topicSlug: slug,
          customTopic: isCustom ? topicName : undefined,
          level: result.level,
          assessmentResult: result,
        }),
      });

      if (!response.ok) throw new Error("Failed to create course");

      const data = await response.json();
      router.push(`/course/${data.courseId}`);
    } catch (err) {
      setError("Failed to create course. Please sign in first.");
      console.error(err);
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <LoadingSpinner messages={LOADING_MESSAGES.assessment} size="lg" />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="glass-card p-8 max-w-md text-center">
          <p className="text-red-500 mb-4">{error}</p>
          <button
            onClick={generateQuestions}
            className="px-6 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Evaluating state
  if (isEvaluating) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <LoadingSpinner messages={LOADING_MESSAGES.evaluation} size="lg" />
      </div>
    );
  }

  // Result state
  if (result) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
        <ResultCard
          result={result}
          topicName={topicName}
          onStartCourse={handleStartCourse}
        />
      </div>
    );
  }

  // Questions state
  if (questions.length === 0) return null;

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-12">
      {/* Topic header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <p className="text-sm font-medium text-brand-500 mb-2">
          Knowledge Assessment
        </p>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">
          {topicName}
        </h1>
      </motion.div>

      {/* Progress */}
      <ProgressIndicator
        current={currentIndex}
        total={questions.length}
        answers={answers}
      />

      {/* Question */}
      <AnimatePresence mode="wait">
        <QuestionCard
          key={currentIndex}
          question={questions[currentIndex]}
          questionNumber={currentIndex + 1}
          totalQuestions={questions.length}
          selectedAnswer={answers[currentIndex]}
          onAnswer={handleAnswer}
          onNext={handleNext}
          isLast={currentIndex === questions.length - 1}
        />
      </AnimatePresence>
    </div>
  );
}
