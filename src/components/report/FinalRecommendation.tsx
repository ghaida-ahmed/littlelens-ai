"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { RecommendationCode, RecommendationResult } from "@/lib/analysis/types";

const STYLES: Record<
  RecommendationCode,
  { bg: string; ring: string; icon: string; text: string }
> = {
  safe: { bg: "from-emerald-500 to-emerald-600", ring: "ring-emerald-200", icon: "✅", text: "text-emerald-50" },
  supervision: { bg: "from-sky-500 to-sky-600", ring: "ring-sky-200", icon: "👀", text: "text-sky-50" },
  notYoung: { bg: "from-amber-500 to-orange-500", ring: "ring-amber-200", icon: "⚠️", text: "text-amber-50" },
  notRecommended: { bg: "from-rose-500 to-rose-600", ring: "ring-rose-200", icon: "⛔", text: "text-rose-50" },
};

/** The single, clear parent recommendation that closes the report. */
export function FinalRecommendation({ recommendation }: { recommendation: RecommendationResult }) {
  const { t } = useLanguage();
  const style = STYLES[recommendation.code];

  return (
    <section
      className={`overflow-hidden rounded-2xl bg-gradient-to-br ${style.bg} p-6 text-white shadow-lg ring-1 ring-inset ${style.ring} sm:p-8`}
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
        {t.report.recommendationTitle}
      </p>
      <div className="mt-3 flex items-start gap-4">
        <span className="text-4xl leading-none" aria-hidden="true">
          {style.icon}
        </span>
        <div>
          <h2 className="text-2xl font-extrabold leading-tight">
            {t.recommendations[recommendation.code]}
          </h2>
          <ul className="mt-2 space-y-1">
            {recommendation.reasons.map((reason) => (
              <li key={reason} className={`text-sm leading-relaxed ${style.text}`}>
                {t.reasons[reason as keyof typeof t.reasons] ?? reason}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
