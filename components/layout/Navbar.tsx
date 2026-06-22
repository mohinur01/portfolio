"use client";

import Link from "next/link";
import { Download, Github, Linkedin, Mail, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useTheme } from "@/components/theme/ThemeProvider";
import { siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#education", label: "Education" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink-200/80 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-ink-950/85">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="/" className="focus-ring rounded-md text-sm font-bold tracking-tight">
          Nur Yusufjanova
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring rounded-md px-3 py-2 text-sm font-medium text-ink-600 transition hover:text-ink-950 dark:text-ink-300 dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={siteConfig.socials.github}
            className="focus-ring rounded-md p-2 text-ink-600 transition hover:bg-ink-100 hover:text-ink-950 dark:text-ink-300 dark:hover:bg-white/10 dark:hover:text-white"
            aria-label="View GitHub profile"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github className="h-4 w-4" aria-hidden />
          </a>
          <a
            href={siteConfig.socials.linkedin}
            className="focus-ring rounded-md p-2 text-ink-600 transition hover:bg-ink-100 hover:text-ink-950 dark:text-ink-300 dark:hover:bg-white/10 dark:hover:text-white"
            aria-label="View LinkedIn profile"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin className="h-4 w-4" aria-hidden />
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            className="focus-ring rounded-md p-2 text-ink-600 transition hover:bg-ink-100 hover:text-ink-950 dark:text-ink-300 dark:hover:bg-white/10 dark:hover:text-white"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
          </button>
          <ButtonLink href={siteConfig.resumeUrl} download variant="primary" className="min-h-9 px-3">
            <Download className="h-4 w-4" aria-hidden />
            Resume
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="focus-ring rounded-md p-2 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        className={cn(
          "border-t border-ink-200 bg-white px-5 py-4 shadow-soft dark:border-white/10 dark:bg-ink-950 md:hidden",
          open ? "block" : "hidden"
        )}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="focus-ring rounded-md px-3 py-2 text-sm font-medium text-ink-700 dark:text-ink-200"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-3 flex items-center gap-2">
            <ButtonLink href={siteConfig.resumeUrl} download variant="primary" className="flex-1">
              <Download className="h-4 w-4" aria-hidden />
              Resume
            </ButtonLink>
            <button
              type="button"
              onClick={toggleTheme}
              className="focus-ring min-h-11 rounded-md border border-ink-200 px-4 dark:border-white/15"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
            </button>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <a
              href={`mailto:${siteConfig.email}`}
              className="focus-ring rounded-md border border-ink-200 p-3 text-ink-700 dark:border-white/15 dark:text-ink-200"
              aria-label="Email Nur"
            >
              <Mail className="h-4 w-4" aria-hidden />
            </a>
            <a
              href={siteConfig.socials.github}
              className="focus-ring rounded-md border border-ink-200 p-3 text-ink-700 dark:border-white/15 dark:text-ink-200"
              aria-label="View GitHub profile"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-4 w-4" aria-hidden />
            </a>
            <a
              href={siteConfig.socials.linkedin}
              className="focus-ring rounded-md border border-ink-200 p-3 text-ink-700 dark:border-white/15 dark:text-ink-200"
              aria-label="View LinkedIn profile"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
