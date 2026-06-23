"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { SectionHeading } from "./HowItWorks";

const ITEM_ICONS = ["⚙️", "💬", "🔌"];

/** "About the scoring system" — explains the transparent, rule-based engine. */
export function ScoringSection() {
  const { t } = useLanguage();

  return (
    <section id="scoring" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title={t.scoring.title} subtitle={t.scoring.subtitle} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.scoring.items.map((item, index) => (
            <div
              key={item.title}
              className="rounded-2xl border border-black/5 bg-canvas p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-2xl shadow-sm">
                {ITEM_ICONS[index]}
              </div>
              <h3 className="mt-4 text-base font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
