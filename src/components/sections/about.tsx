"use client";

import { motion } from "framer-motion";
import { Brain, Code2, BarChart3 } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { timeline } from "@/lib/data";

const focuses = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description:
      "Designing intelligent systems with deep learning, NLP, and computer vision to solve real-world challenges.",
  },
  {
    icon: Code2,
    title: "Full Stack Development",
    description:
      "Building performant web applications with modern frameworks, clean architecture, and exceptional user experiences.",
  },
  {
    icon: BarChart3,
    title: "Data-Driven Solutions",
    description:
      "Transforming raw data into actionable insights through analytics, visualization, and predictive modeling.",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="About Me"
          subtitle="Computer Engineering student at University of Mumbai with a passion for building impactful technology."
        />

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left - Focus areas */}
          <div className="space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-slate-600 dark:text-slate-400 leading-relaxed"
            >
              I&apos;m a Computer Engineering student focused on the intersection of artificial intelligence and software engineering. I build full-stack applications enhanced by machine learning, with a particular interest in NLP, data science, and cloud-native architectures.
            </motion.p>

            <div className="space-y-4">
              {focuses.map((focus, i) => (
                <motion.div
                  key={focus.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800"
                >
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-blue-100 dark:bg-cyan-950/50 flex items-center justify-center text-blue-600 dark:text-cyan-400">
                    <focus.icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white text-sm mb-1">
                      {focus.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {focus.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right - Timeline */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg font-semibold text-slate-900 dark:text-white mb-6"
            >
              Highlights
            </motion.h3>
            <div className="relative space-y-8 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200 dark:before:bg-slate-700">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="relative pl-8"
                >
                  <div className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2 border-blue-600 dark:border-cyan-400 bg-white dark:bg-slate-900" />
                  <span className="text-xs font-medium text-blue-600 dark:text-cyan-400 uppercase tracking-wide">
                    {item.year}
                  </span>
                  <h4 className="font-semibold text-slate-900 dark:text-white mt-1">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
