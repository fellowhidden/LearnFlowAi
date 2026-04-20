"use client";

import { motion } from "framer-motion";
import { Search, ClipboardCheck, BookOpen, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Choose Your Topic",
    description:
      "Search for any topic or pick from our curated categories. Type anything from 'Python' to 'Behavioral Economics'.",
    color: "from-blue-500 to-indigo-500",
    bgColor: "bg-blue-500/10",
    step: "01",
  },
  {
    icon: ClipboardCheck,
    title: "Take the Assessment",
    description:
      "Our AI asks 6 adaptive questions to understand your current knowledge level — no guessing, no one-size-fits-all.",
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-500/10",
    step: "02",
  },
  {
    icon: BookOpen,
    title: "Learn at Your Level",
    description:
      "Get a personalized course with AI-generated notes, curated YouTube videos, and quizzes — starting right where you need to.",
    color: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-500/10",
    step: "03",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 px-4 bg-surface-50/50 dark:bg-surface-900/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-surface-900 dark:text-white mb-4">
            How It Works
          </h2>
          <p className="text-surface-500 dark:text-surface-400 text-lg max-w-xl mx-auto">
            From zero to learning in under 2 minutes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connection line (desktop) */}
          <div className="hidden md:block absolute top-24 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-emerald-500/20" />

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative text-center"
            >
              {/* Step number */}
              <div className="relative inline-flex mb-6">
                <div
                  className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}
                >
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white dark:bg-surface-800 border-2 border-surface-200 dark:border-surface-700 flex items-center justify-center text-xs font-bold text-surface-600 dark:text-surface-300 shadow-sm">
                  {step.step}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-surface-900 dark:text-white mb-3">
                {step.title}
              </h3>
              <p className="text-surface-500 dark:text-surface-400 leading-relaxed max-w-sm mx-auto">
                {step.description}
              </p>

              {/* Arrow between steps (mobile) */}
              {index < steps.length - 1 && (
                <div className="md:hidden flex justify-center my-6">
                  <ArrowRight className="w-5 h-5 text-surface-300 dark:text-surface-600 rotate-90" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
