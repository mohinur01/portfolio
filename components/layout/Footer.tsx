import { Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function Footer() {
  return (
    <footer className="border-t border-ink-200 px-5 py-10 dark:border-white/10 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 text-sm text-ink-600 dark:text-ink-300 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
        <div className="flex items-center gap-3">
          <a
            href={`mailto:${siteConfig.email}`}
            className="focus-ring rounded-md p-2 hover:text-ink-950 dark:hover:text-white"
            aria-label="Email Nur"
          >
            <Mail className="h-4 w-4" aria-hidden />
          </a>
          <a
            href={siteConfig.socials.github}
            className="focus-ring rounded-md p-2 hover:text-ink-950 dark:hover:text-white"
            aria-label="View GitHub profile"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github className="h-4 w-4" aria-hidden />
          </a>
          <a
            href={siteConfig.socials.linkedin}
            className="focus-ring rounded-md p-2 hover:text-ink-950 dark:hover:text-white"
            aria-label="View LinkedIn profile"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
