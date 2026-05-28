import { IconGithub, IconLinkedin, IconX } from "@/components/SocialIcons";
import { personalInfo } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-5">
        <p className="text-sm text-slate-400 dark:text-slate-500">
          © 2026{" "}
          <span className="text-slate-600 dark:text-slate-300 font-medium">
            {personalInfo.name}
          </span>
          . All rights reserved.
        </p>

        <div className="flex items-center gap-4">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <IconGithub width={18} height={18} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <IconLinkedin width={18} height={18} />
          </a>
          <a
            href={personalInfo.twitter}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter / X"
            className="text-slate-400 dark:text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <IconX width={18} height={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
