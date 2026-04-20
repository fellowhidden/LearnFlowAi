"use client";

import { cn } from "@/lib/utils";

interface ProgressIndicatorProps {
  current: number;
  total: number;
  answers: (number | null)[];
}

export function ProgressIndicator({ current, total, answers }: ProgressIndicatorProps) {
  return (
    <div className="flex items-center gap-2 mb-8">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "h-2 rounded-full transition-all duration-300",
            i === current
              ? "w-8 bg-brand-500"
              : answers[i] !== null
              ? "w-4 bg-brand-300 dark:bg-brand-600"
              : "w-4 bg-surface-200 dark:bg-surface-700"
          )}
        />
      ))}
    </div>
  );
}
