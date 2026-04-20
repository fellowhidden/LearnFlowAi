"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, ArrowRight, Sparkles } from "lucide-react";
import type { TopicData } from "@/types";
import { slugify } from "@/lib/utils";

export function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<TopicData[]>([]);
  const [topics, setTopics] = useState<TopicData[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    fetch("/api/topics")
      .then((r) => r.json())
      .then((data) => setTopics(data.topics || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (query.length > 0) {
      const filtered = topics.filter((t) =>
        t.name.toLowerCase().includes(query.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [query, topics]);

  const handleSearch = () => {
    if (!query.trim()) return;
    const matchedTopic = topics.find(
      (t) => t.name.toLowerCase() === query.toLowerCase()
    );
    const slug = matchedTopic ? matchedTopic.slug : slugify(query);
    router.push(`/assess/${slug}?custom=${!matchedTopic}&name=${encodeURIComponent(query)}`);
  };

  const handleSelectSuggestion = (topic: TopicData) => {
    setQuery(topic.name);
    setShowSuggestions(false);
    router.push(`/assess/${topic.slug}`);
  };

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background mesh gradient */}
      <div className="absolute inset-0 mesh-gradient" />

      {/* Floating orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-brand-500/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-indigo-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 text-sm font-medium mb-8"
        >
          <Sparkles className="w-4 h-4" />
          AI-Powered Adaptive Learning
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
        >
          <span className="text-surface-900 dark:text-white">Learn anything.</span>
          <br />
          <span className="gradient-text">At your level.</span>
          <br />
          <span className="text-surface-900 dark:text-white">Right now.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg sm:text-xl text-surface-500 dark:text-surface-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          AI assesses your knowledge, builds a personalized course, and guides you
          from where you are to where you want to be — with notes, videos, and
          quizzes.
        </motion.p>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative max-w-2xl mx-auto"
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-500 to-purple-600 rounded-2xl opacity-20 group-hover:opacity-30 blur transition-opacity" />
            <div className="relative flex items-center bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 shadow-2xl shadow-brand-500/10">
              <Search className="w-5 h-5 text-surface-400 ml-5" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                onFocus={() => query.length > 0 && setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                placeholder="What do you want to learn today?"
                className="flex-1 px-4 py-5 bg-transparent text-surface-900 dark:text-white placeholder-surface-400 text-lg outline-none"
              />
              <button
                onClick={handleSearch}
                className="m-2 px-6 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-purple-600 text-white font-semibold hover:from-brand-700 hover:to-purple-700 transition-all shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 flex items-center gap-2"
              >
                Explore
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Suggestions dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 rounded-xl shadow-2xl overflow-hidden z-50"
            >
              {suggestions.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => handleSelectSuggestion(topic)}
                  className="w-full flex items-center gap-3 px-5 py-3 hover:bg-surface-50 dark:hover:bg-surface-700/50 transition-colors text-left"
                >
                  <Search className="w-4 h-4 text-surface-400" />
                  <span className="text-surface-900 dark:text-white font-medium">
                    {topic.name}
                  </span>
                  <span className="text-sm text-surface-400 ml-auto">
                    {topic.category}
                  </span>
                </button>
              ))}
            </motion.div>
          )}
        </motion.div>

        {/* Quick stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex items-center justify-center gap-6 sm:gap-10 mt-12 text-sm text-surface-400"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>10+ Topics</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-400" />
            <span>AI Personalized</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-purple-400" />
            <span>Free to Start</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
