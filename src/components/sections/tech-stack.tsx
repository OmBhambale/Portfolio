"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { techStack } from "@/lib/data";

function getIcon(iconName: string) {
  const formatted = iconName
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const icons = LucideIcons as unknown as Record<string, any>;
  return icons[formatted] || LucideIcons.Code2;
}

export function TechStack() {
  return (
    <section id="skills" className="py-24 px-6 bg-slate-50/50 dark:bg-slate-800/20">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Tech Stack"
          subtitle="Technologies and tools I use to bring ideas to life."
        />

        <div className="grid md:grid-cols-2 gap-10">
          {Object.entries(techStack).map(([category, items], catIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
            >
              <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
                {category}
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {items.map((item, i) => {
                  const Icon = getIcon(item.icon);
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      whileHover={{ y: -2 }}
                      className="group flex flex-col items-center gap-2 p-4 rounded-xl bg-white dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/50 hover:border-blue-200 dark:hover:border-cyan-800 hover:shadow-md hover:shadow-blue-500/5 dark:hover:shadow-cyan-500/5 transition-all cursor-default"
                    >
                      <div className="text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                        <Icon size={22} />
                      </div>
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-300 text-center">
                        {item.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
