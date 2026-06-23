"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { ProgressBar } from "../ui/ProgressBar";
import { Badge } from "../ui/Badge";
import { localizeNumber } from "@/lib/utils";
import type { EducationalResult } from "@/lib/analysis/types";

/** Educational value: not just a number — what the child may actually gain. */
export function EducationalValue({ educational }: { educational: EducationalResult }) {
  const { t, lang } = useLanguage();
  const weak = educational.topics.includes("none") || educational.topics.length === 0;

  return (
    <section className="card p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
          <span aria-hidden="true">📚</span>
          {t.report.eduTitle}
        </h2>
        <span className="text-lg font-extrabold tabular-nums text-ink">
          {localizeNumber(educational.score, lang)}%
        </span>
      </div>
      <ProgressBar value={educational.score} polarity="positive" className="mt-3" />

      {weak ? (
        <p className="mt-4 rounded-lg bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">
          {t.report.eduWeak}
        </p>
      ) : (
        <div className="mt-4">
          <p className="text-sm font-semibold text-ink">{t.report.eduIntroStrong}</p>
          <p className="mt-1 text-xs font-medium uppercase tracking-wider text-ink-soft">
            {t.report.eduTopicsLabel}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {educational.topics.map((topic) => (
              <Badge key={topic} tone="emerald">
                ✓ {t.topics[topic]}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
