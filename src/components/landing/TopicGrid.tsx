"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TopicIcon } from "@/components/shared/TopicIcon";
import type { TopicData } from "@/types";

const categoryColors: Record<string, string> = {
  Business: "from-blue-500/10 to-indigo-500/10 border-blue-500/20 hover:border-blue-500/40",
  Technology: "from-emerald-500/10 to-teal-500/10 border-emerald-500/20 hover:border-emerald-500/40",
  Science: "from-purple-500/10 to-violet-500/10 border-purple-500/20 hover:border-purple-500/40",
  Design: "from-pink-500/10 to-rose-500/10 border-pink-500/20 hover:border-pink-500/40",
};

const iconColors: Record<string, string> = {
  Business: "text-blue-500 bg-blue-500/10",
  Technology: "text-emerald-500 bg-emerald-500/10",
  Science: "text-purple-500 bg-purple-500/10",
  Design: "text-pink-500 bg-pink-500/10",
};

export function TopicGrid() {
  const [topics, setTopics] = useState<TopicData[]>([]);

  useEffect(() => {
    fetch("/api/topics")
      .then((r) => r.json())
      .then((data) => setTopics(data.topics || []))
      .catch(() => {});
  }, []);

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-surface-900 dark:text-white mb-4">
            Popular Topics
          </h2>
          <p className="text-surface-500 dark:text-surface-400 text-lg max-w-xl mx-auto">
            Choose a topic to start your personalized learning journey
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {topics.map((topic, index) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                href={`/assess/${topic.slug}`}
                className={`group block p-5 rounded-2xl border bg-gradient-to-br ${
                  categoryColors[topic.category] || categoryColors.Business
                } transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                      iconColors[topic.category] || iconColors.Business
                    }`}
                  >
                    <TopicIcon name={topic.iconName} className="w-5 h-5" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-surface-300 dark:text-surface-600 group-hover:text-surface-500 dark:group-hover:text-surface-400 transition-colors transform group-hover:translate-x-1 duration-200" />
                </div>

                <h3 className="font-semibold text-surface-900 dark:text-white mb-1">
                  {topic.name}
                </h3>
                <p className="text-sm text-surface-500 dark:text-surface-400 leading-relaxed">
                  {topic.description}
                </p>

                <div className="mt-3">
                  <span className="text-xs font-medium px-2 py-1 rounded-full bg-surface-100 dark:bg-surface-800 text-surface-500 dark:text-surface-400">
                    {topic.category}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
