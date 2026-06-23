"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

/** "About LittleLens" — short brand/mission block. */
export function AboutSection() {
  const { t } = useLanguage();
  const points = [t.about.point1, t.about.point2, t.about.point3];

  return (
    <section id="about" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 to-brand-500 p-8 text-white sm:p-12">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {t.about.title}
              </h2>
              <p className="mt-4 leading-relaxed text-white/90">{t.about.body}</p>
            </div>
            <ul className="space-y-3">
              {points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm font-medium backdrop-blur-sm"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20">
                    ★
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
