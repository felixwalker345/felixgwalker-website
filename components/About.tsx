"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Server, Wrench } from "lucide-react";
import { personalInfo, skills } from "@/lib/data";

const categories = [
  {
    label: "Frontend",
    icon: Code2,
    items: skills.frontend,
    card: "border-indigo-200/70 dark:border-indigo-800/50 bg-indigo-50/60 dark:bg-indigo-950/20",
    icon_: "text-indigo-500",
    tag: "bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300",
  },
  {
    label: "Backend",
    icon: Server,
    items: skills.backend,
    card: "border-emerald-200/70 dark:border-emerald-800/50 bg-emerald-50/60 dark:bg-emerald-950/20",
    icon_: "text-emerald-500",
    tag: "bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300",
  },
  {
    label: "Tools & DevOps",
    icon: Wrench,
    items: skills.tools,
    card: "border-violet-200/70 dark:border-violet-800/50 bg-violet-50/60 dark:bg-violet-950/20",
    icon_: "text-violet-500",
    tag: "bg-violet-100 dark:bg-violet-900/60 text-violet-700 dark:text-violet-300",
  },
];

export function About() {
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-80px" });

  const gridRef = useRef(null);
  const gridInView = useInView(gridRef, { once: true, margin: "-60px" });

  return (
    <section id="about" className="py-28 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-2xl mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-500 dark:text-indigo-400 mb-3">
            About Me
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
            Crafting software that&apos;s a{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-500 to-violet-600">
              pleasure to use
            </span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {personalInfo.longBio}
          </p>
        </motion.div>

        {/* Skills grid */}
        <motion.div
          ref={gridRef}
          initial={{ opacity: 0, y: 32 }}
          animate={gridInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={gridInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.15 + i * 0.1,
                  ease: "easeOut",
                }}
                className={`rounded-2xl border p-6 ${cat.card}`}
              >
                <div className="flex items-center gap-2.5 mb-5">
                  <Icon size={20} className={cat.icon_} />
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {cat.label}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <span
                      key={skill}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium ${cat.tag}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

