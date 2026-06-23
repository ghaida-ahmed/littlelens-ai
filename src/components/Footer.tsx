"use client";

import { Logo } from "./Logo";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { BRAND } from "@/lib/i18n/translations";

/** Site footer with brand, tagline, navigation, and disclaimer. */
export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-black/5 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">{t.footer.tagline}</p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              {t.footer.product}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#analyze" className="text-ink-soft transition hover:text-ink">
                  {t.nav.analyze}
                </a>
              </li>
              <li>
                <a href="#how" className="text-ink-soft transition hover:text-ink">
                  {t.nav.howItWorks}
                </a>
              </li>
              <li>
                <a href="#scoring" className="text-ink-soft transition hover:text-ink">
                  {t.nav.scoring}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              {t.footer.resources}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">{t.footer.disclaimer}</p>
          </div>
        </div>

        <div className="mt-10 border-t border-black/5 pt-6 text-xs text-ink-soft">
          © {year} {BRAND}. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
