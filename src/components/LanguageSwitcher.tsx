"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

/** Compact EN / AR toggle. Switching also flips the whole layout to RTL/LTR. */
export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className="inline-flex items-center rounded-full border border-black/10 bg-white p-0.5 text-sm font-semibold shadow-sm"
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`press rounded-full px-3 py-1 transition-colors ${
          lang === "en" ? "bg-brand-600 text-white" : "text-ink-soft hover:text-ink"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("ar")}
        aria-pressed={lang === "ar"}
        className={`press rounded-full px-3 py-1 transition-colors ${
          lang === "ar" ? "bg-brand-600 text-white" : "text-ink-soft hover:text-ink"
        }`}
      >
        ع
      </button>
    </div>
  );
}
