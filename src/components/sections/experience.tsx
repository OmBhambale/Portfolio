"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { experiences } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-slate-50/50 dark:bg-slate-800/20">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          title="Experience"
          subtitle="Professional experience and impactful contributions."
        />

        <div className="relative space-y-10 before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-px before:bg-slate-200 dark:before:bg-slate-700">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative pl-14"
            >
              <div className="absolute left-0 top-0 w-10 h-10 rounded-xl bg-blue-100 dark:bg-cyan-950/50 flex items-center justify-center text-blue-600 dark:text-cyan-400">
                <Briefcase size={18} />
              </div>

              <div className="p-5 rounded-xl bg-white dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/50">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    {exp.role}
                  </h3>
                  <span className="text-xs font-medium text-blue-600 dark:text-cyan-400 bg-blue-50 dark:bg-cyan-950/30 px-2.5 py-1 rounded-md w-fit">
                    {exp.period}
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-3">
                  {exp.company}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
