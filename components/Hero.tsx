"use client";

import { motion } from "framer-motion";
import { ArrowDown, ChevronDown, Mail } from "lucide-react";
import { IconGithub, IconLinkedin, IconX } from "@/components/SocialIcons";
import { personalInfo } from "@/lib/data";

const show = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Radial glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-indigo-400/10 dark:bg-indigo-600/8 blur-3xl" />
        <div className="absolute left-1/4 bottom-1/4 w-[300px] h-[300px] rounded-full bg-violet-400/8 dark:bg-violet-600/6 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24">
        <div className="max-w-3xl">
          {/* Availability badge */}
          <motion.div {...show(0)} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 text-sm font-medium mb-8 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {personalInfo.availableForWork
              ? "Open to new opportunities"
              : "Currently unavailable"}
          </motion.div>

          {/* Headline */}
          <motion.h1
            {...show(0.1)}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]"
          >
            Hi, I&apos;m{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-500 via-violet-500 to-purple-600">
              {personalInfo.name}
            </span>
          </motion.h1>

          {/* Role */}
          <motion.p
            {...show(0.2)}
            className="mt-3 text-sm font-semibold uppercase tracking-widest text-indigo-500 dark:text-indigo-400"
          >
            {personalInfo.role}
          </motion.p>

          {/* Tagline */}
          <motion.p
            {...show(0.3)}
            className="mt-5 text-xl sm:text-2xl font-medium text-slate-500 dark:text-slate-400"
          >
            {personalInfo.tagline}
          </motion.p>

          {/* Bio */}
          <motion.p
            {...show(0.4)}
            className="mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl"
          >
            {personalInfo.bio}
          </motion.p>

          {/* CTAs */}
          <motion.div
            {...show(0.5)}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors shadow-lg shadow-indigo-500/25"
            >
              View My Work
              <ArrowDown size={16} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 font-semibold text-sm transition-colors"
            >
              <Mail size={16} />
              Say Hello
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div
            {...show(0.6)}
            className="mt-10 flex items-center gap-5"
          >
            <span className="text-sm text-slate-400 dark:text-slate-500 font-medium">
              Find me on
            </span>
            <div className="flex items-center gap-4">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <IconGithub width={20} height={20} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <IconLinkedin width={20} height={20} />
              </a>
              <a
                href={personalInfo.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                className="text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <IconX width={20} height={20} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400 dark:text-slate-600 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
        aria-label="Scroll to About section"
      >
        <span className="text-[10px] font-semibold uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.a>
    </section>
  );
}
