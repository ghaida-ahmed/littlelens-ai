"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { ProgressBar } from "../ui/ProgressBar";
import { Badge } from "../ui/Badge";
import { localizeNumber } from "@/lib/utils";
import type { AiContentResult } from "@/lib/analysis/types";

const LEVEL_TONE = { low: "emerald", moderate: "amber", high: "rose" } as const;

/** Dedicated AI-generated-content analysis with percentage, label, and reasons. */
export function AiContentSection({ ai }: { ai: AiContentResult }) {
  const { t, lang } = useLanguage();

  return (
    <section className="card p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
          <span aria-hidden="true">🤖</span>
          {t.report.aiTitle}
        </h2>
        <Badge tone={LEVEL_TONE[ai.level]}>{t.report.aiLevelLabel[ai.level]}</Badge>
      </div>

      <div className="mt-4 flex items-end justify-between">
        <span className="text-sm font-medium text-ink-soft">{t.report.aiPercent}</span>
        <span className="text-2xl font-extrabold text-ink">{localizeNumber(ai.percentage, lang)}%</span>
      </div>
      {/* AI content is a "risk" dimension: more = redder. */}
      <ProgressBar value={ai.percentage} polarity="risk" className="mt-2" />

      <ul className="mt-4 space-y-1.5">
        {ai.reasons.map((reason) => (
          <li key={reason} className="flex gap-2 text-sm leading-relaxed text-ink-soft">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-400" />
            {t.reasons[reason as keyof typeof t.reasons] ?? reason}
          </li>
        ))}
      </ul>
    </section>
  );
}
