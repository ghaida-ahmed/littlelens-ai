"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";

const STEP_ICONS = ["🔗", "🔍", "📊", "✅"];

/** "How it works" — four-step explainer. */
export function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section id="how" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title={t.howItWorks.title} subtitle={t.howItWorks.subtitle} />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.howItWorks.steps.map((step, index) => (
            <li key={step.title} className="card card-hover relative p-6">
              <span className="absolute end-5 top-5 text-sm font-bold tabular-nums text-brand-200">
                0{index + 1}
              </span>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 text-2xl ring-1 ring-inset ring-brand-100">
                {STEP_ICONS[index]}
              </div>
              <h3 className="mt-4 text-base font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h2>
      <p className="mt-3 text-lg leading-relaxed text-ink-soft">{subtitle}</p>
    </div>
  );
}
