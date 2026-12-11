"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu after navigation.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/75">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-surface focus:px-3 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="group flex items-baseline gap-2.5" aria-label="Rahil Ahmed — home">
          <span className="font-serif text-[1.35rem] leading-none tracking-tight text-fg">Rahil Ahmed</span>
          <span className="hidden font-mono text-[0.68rem] uppercase tracking-[0.1em] text-faint transition-colors group-hover:text-accent md:inline">
            Research
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((item, i) => {
            const active = isActive(pathname, item.href);
            const startsSecondary = !item.primary && nav[i - 1]?.primary;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative px-3 py-2 transition-colors ${startsSecondary ? "ml-3" : ""} ${
                  item.primary ? "text-[0.93rem]" : "text-[0.85rem]"
                } ${active ? "text-fg" : item.primary ? "text-muted hover:text-fg" : "text-faint hover:text-fg"}`}
              >
                {item.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-3 -bottom-[13px] h-px bg-fg transition-opacity ${
                    active ? "opacity-100" : "opacity-0"
                  }`}
                />
              </Link>
            );
          })}
          <span className="mx-2 h-5 w-px bg-line" aria-hidden />
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-muted hover:bg-line/60 hover:text-fg"
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.6} /> : <Menu className="h-5 w-5" strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Primary"
        hidden={!open}
        className="absolute inset-x-0 top-full border-y border-line bg-bg shadow-[0_12px_24px_-12px_rgba(0,0,0,0.18)] lg:hidden"
      >
        <ul className="mx-auto max-w-5xl px-5 py-3 sm:px-8">
          {nav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between border-b border-line last:border-0 ${
                    item.primary ? "py-3.5 font-serif text-[1.2rem]" : "py-3 text-[0.95rem]"
                  } ${active ? "text-fg" : "text-muted"}`}
                >
                  {item.label}
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
