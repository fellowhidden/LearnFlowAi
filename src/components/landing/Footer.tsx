"use client";

import { BookOpen, Github, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-surface-200 dark:border-surface-800 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-surface-900 dark:text-white">
              LearnFlow AI
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-surface-500 dark:text-surface-400">
            <a href="#" className="hover:text-surface-900 dark:hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-surface-900 dark:hover:text-white transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-surface-900 dark:hover:text-white transition-colors">
              Contact
            </a>
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-surface-400 hover:text-surface-900 dark:hover:text-white hover:bg-surface-100 dark:hover:bg-surface-800 transition-all"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-surface-400 hover:text-surface-900 dark:hover:text-white hover:bg-surface-100 dark:hover:bg-surface-800 transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-surface-200 dark:border-surface-800 text-center text-sm text-surface-400">
          © {new Date().getFullYear()} LearnFlow AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
