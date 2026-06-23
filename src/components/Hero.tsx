"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { UrlInputCard } from "./UrlInputCard";
import { Badge } from "./ui/Badge";

interface HeroProps {
  onAnalyze: (url: string) => void;
  loading: boolean;
  errorKey?: "invalidUrl" | "serverError" | null;
}

/** Landing hero containing the headline and the analyze form (the dashboard entry). */
export function Hero({ onAnalyze, loading, errorKey }: HeroProps) {
  const { t } = useLanguage();

  const features = [t.hero.feature1, t.hero.feature2, t.hero.feature3];

  return (
    <section id="analyze" className="bg-aurora scroll-mt-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center">
        <div className="animate-fade-up">
          <Badge tone="brand">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-500" />
            {t.hero.badge}
          </Badge>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl">
            {t.hero.titleLead}{" "}
            <span className="bg-gradient-to-r from-brand-600 to-brand-400 bg-clip-text text-transparent">
              {t.hero.titleHighlight}
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
            {t.hero.subtitle}
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink">
            {features.map((feature) => (
              <li key={feature} className="inline-flex items-center gap-2">
                <CheckIcon />
                {feature}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-ink-soft">{t.hero.trustNote}</p>
        </div>

        <div className="animate-fade-up lg:justify-self-end" style={{ animationDelay: "80ms" }}>
          <UrlInputCard onAnalyze={onAnalyze} loading={loading} errorKey={errorKey} />
        </div>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 text-accent-600" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.3 3.3 6.8-6.8a1 1 0 0 1 1.4 0Z"
        clipRule="evenodd"
      />
    </svg>
  );
}
