// ==========================================
// App-wide Constants
// ==========================================

export const APP_NAME = "LearnFlow AI";
export const APP_TAGLINE = "Learn anything. At your level. Right now.";
export const APP_DESCRIPTION =
  "AI-powered adaptive learning platform that assesses your knowledge, generates personalized courses, and helps you learn at your own pace.";

export const XP_VALUES = {
  MODULE_COMPLETE: 50,
  QUIZ_PASS: 100,
  QUIZ_PERFECT: 200,
  COURSE_COMPLETE: 500,
  DAILY_STREAK: 10,
} as const;

export const QUIZ_PASS_THRESHOLD = 60; // percentage

export const TOPIC_CATEGORIES = [
  "Business",
  "Technology",
  "Science",
  "Design",
] as const;

export const LOADING_MESSAGES = {
  assessment: [
    "Crafting personalized questions...",
    "Analyzing your topic...",
    "Building your assessment...",
  ],
  evaluation: [
    "Evaluating your responses...",
    "Analyzing knowledge level...",
    "Personalizing your learning path...",
  ],
  courseGeneration: [
    "Designing your curriculum...",
    "Building your course modules...",
    "Creating your personalized course...",
  ],
  moduleContent: [
    "Generating module notes...",
    "Writing educational content...",
    "Preparing your learning materials...",
  ],
  quizGeneration: [
    "Creating quiz questions...",
    "Building your assessment...",
    "Preparing your test...",
  ],
} as const;

export const LEVEL_CONFIGS = {
  ABSOLUTE_BEGINNER: {
    label: "Absolute Beginner",
    color: "violet",
    hex: "#8B5CF6",
    bgClass: "bg-violet-500/10",
    textClass: "text-violet-500",
    borderClass: "border-violet-500/30",
  },
  BEGINNER: {
    label: "Beginner",
    color: "blue",
    hex: "#3B82F6",
    bgClass: "bg-blue-500/10",
    textClass: "text-blue-500",
    borderClass: "border-blue-500/30",
  },
  INTERMEDIATE: {
    label: "Intermediate",
    color: "amber",
    hex: "#F59E0B",
    bgClass: "bg-amber-500/10",
    textClass: "text-amber-500",
    borderClass: "border-amber-500/30",
  },
  ADVANCED: {
    label: "Advanced",
    color: "red",
    hex: "#EF4444",
    bgClass: "bg-red-500/10",
    textClass: "text-red-500",
    borderClass: "border-red-500/30",
  },
} as const;

export const NAV_LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/profile", label: "Profile" },
] as const;
