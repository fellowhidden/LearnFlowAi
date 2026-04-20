"use client";

import { cn } from "@/lib/utils";

interface SkeletonLoaderProps {
  variant?: "card" | "text" | "module-list" | "content";
  count?: number;
  className?: string;
}

export function SkeletonLoader({ variant = "text", count = 1, className }: SkeletonLoaderProps) {
  if (variant === "card") {
    return (
      <div className={cn("grid gap-4", className)}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="glass-card p-6 space-y-4">
            <div className="skeleton-pulse h-5 w-2/3" />
            <div className="skeleton-pulse h-4 w-full" />
            <div className="skeleton-pulse h-4 w-4/5" />
            <div className="flex gap-2 mt-4">
              <div className="skeleton-pulse h-8 w-20 rounded-full" />
              <div className="skeleton-pulse h-8 w-16 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === "module-list") {
    return (
      <div className={cn("space-y-3", className)}>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-surface-50 dark:bg-surface-800/50">
            <div className="skeleton-pulse w-10 h-10 rounded-full shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="skeleton-pulse h-4 w-3/4" />
              <div className="skeleton-pulse h-3 w-1/2" />
            </div>
            <div className="skeleton-pulse w-16 h-6 rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  if (variant === "content") {
    return (
      <div className={cn("space-y-4", className)}>
        <div className="skeleton-pulse h-8 w-1/3" />
        <div className="skeleton-pulse h-4 w-full" />
        <div className="skeleton-pulse h-4 w-full" />
        <div className="skeleton-pulse h-4 w-4/5" />
        <div className="skeleton-pulse h-6 w-1/4 mt-6" />
        <div className="skeleton-pulse h-4 w-full" />
        <div className="skeleton-pulse h-4 w-full" />
        <div className="skeleton-pulse h-4 w-3/5" />
        <div className="skeleton-pulse h-32 w-full mt-4 rounded-xl" />
        <div className="skeleton-pulse h-4 w-full" />
        <div className="skeleton-pulse h-4 w-2/3" />
      </div>
    );
  }

  // Default: text lines
  return (
    <div className={cn("space-y-3", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton-pulse h-4 w-full" style={{ width: `${85 + Math.random() * 15}%` }} />
      ))}
    </div>
  );
}
