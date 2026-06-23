"use client";

import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLanguage } from "@/lib/i18n/LanguageContext";

/** Sticky top navigation with anchor links and the language switcher. */
export function Navbar() {
  const { t } = useLanguage();

  const links = [
    { href: "#analyze", label: t.nav.home },
    { href: "#how", label: t.nav.howItWorks },
    { href: "#scoring", label: t.nav.scoring },
    { href: "#about", label: t.nav.about },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="shrink-0" aria-label="LittleLens home">
          <Logo />
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-soft transition hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <a
            href="#analyze"
            className="press hidden rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition-colors hover:bg-brand-700 sm:inline-block"
          >
            {t.nav.analyze}
          </a>
        </div>
      </nav>
    </header>
  );
}
