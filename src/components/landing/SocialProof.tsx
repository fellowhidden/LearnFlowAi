"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Globe, Sparkles } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "AI-Personalized",
    description: "Courses tailored to your exact knowledge level",
  },
  {
    icon: Shield,
    title: "Adaptive Quizzes",
    description: "Test yourself with intelligent assessments",
  },
  {
    icon: Globe,
    title: "Any Topic",
    description: "Learn anything from Finance to React.js",
  },
  {
    icon: Sparkles,
    title: "Always Current",
    description: "AI-generated content that stays fresh and relevant",
  },
];

export function SocialProof() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-8">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Join 10,000+ learners already using LearnFlow AI
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold text-surface-900 dark:text-white mb-4">
            Why Learners Choose Us
          </h2>
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 text-center hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-6 h-6 text-brand-500" />
              </div>
              <h3 className="font-semibold text-surface-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-surface-500 dark:text-surface-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <a
            href="/sign-up"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-brand-600 to-purple-600 text-white text-lg font-semibold hover:from-brand-700 hover:to-purple-700 transition-all shadow-xl shadow-brand-500/25 hover:shadow-brand-500/40 hover:-translate-y-0.5"
          >
            Start Learning Free
            <Sparkles className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
