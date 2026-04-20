import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatXP(xp: number): string {
  if (xp >= 1000) return `${(xp / 1000).toFixed(1)}k`;
  return xp.toString();
}

export function getLevelColor(level: string): string {
  const colors: Record<string, string> = {
    ABSOLUTE_BEGINNER: "text-violet-500 bg-violet-500/10 border-violet-500/30",
    BEGINNER: "text-blue-500 bg-blue-500/10 border-blue-500/30",
    INTERMEDIATE: "text-amber-500 bg-amber-500/10 border-amber-500/30",
    ADVANCED: "text-red-500 bg-red-500/10 border-red-500/30",
  };
  return colors[level] || colors.BEGINNER;
}

export function getLevelLabel(level: string): string {
  const labels: Record<string, string> = {
    ABSOLUTE_BEGINNER: "Absolute Beginner",
    BEGINNER: "Beginner",
    INTERMEDIATE: "Intermediate",
    ADVANCED: "Advanced",
  };
  return labels[level] || level;
}

export function getXPLevel(xp: number): { level: number; title: string; progress: number; nextLevelXP: number } {
  const levels = [
    { min: 0, title: "Novice" },
    { min: 100, title: "Apprentice" },
    { min: 300, title: "Scholar" },
    { min: 600, title: "Expert" },
    { min: 1000, title: "Master" },
    { min: 2000, title: "Grandmaster" },
    { min: 5000, title: "Legend" },
  ];

  let currentLevel = 0;
  for (let i = levels.length - 1; i >= 0; i--) {
    if (xp >= levels[i].min) {
      currentLevel = i;
      break;
    }
  }

  const currentMin = levels[currentLevel].min;
  const nextMin = levels[currentLevel + 1]?.min || levels[currentLevel].min * 2;
  const progress = ((xp - currentMin) / (nextMin - currentMin)) * 100;

  return {
    level: currentLevel + 1,
    title: levels[currentLevel].title,
    progress: Math.min(progress, 100),
    nextLevelXP: nextMin,
  };
}

export function getModuleStatusIcon(status: string): string {
  switch (status) {
    case "COMPLETED": return "✅";
    case "UNLOCKED": return "📖";
    case "LOCKED": return "🔒";
    default: return "📖";
  }
}

export function calculateQuizGrade(score: number): { grade: string; color: string } {
  if (score >= 90) return { grade: "A+", color: "text-emerald-500" };
  if (score >= 80) return { grade: "A", color: "text-emerald-500" };
  if (score >= 70) return { grade: "B", color: "text-blue-500" };
  if (score >= 60) return { grade: "C", color: "text-amber-500" };
  if (score >= 50) return { grade: "D", color: "text-orange-500" };
  return { grade: "F", color: "text-red-500" };
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}
