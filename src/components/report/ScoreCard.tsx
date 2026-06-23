"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { ProgressBar, toneClasses } from "../ui/ProgressBar";
import { localizeNumber } from "@/lib/utils";
import type { ScoreKey, ScoreResult } from "@/lib/analysis/types";

const SCORE_ICONS: Record<ScoreKey, string> = {
  childSafety: "🛡️",
  ageSuitability: "🎯",
  educationalValue: "📚",
  overstimulationRisk: "⚡",
  addictionRisk: "⏳",
  aiGenerated: "🤖",
  musicNoise: "🎵",
  commentSentiment: "💬",
};

/** A single score: icon, label, percentage, bar, and the reasons behind it. */
export function ScoreCard({ score }: { score: ScoreResult }) {
  const { t, lang } = useLanguage();
  const unavailable = score.reasons.includes("commentsUnavailable");
  const tone = toneClasses(score.value, score.polarity);

  return (
    <div className="card card-hover flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="text-xl" aria-hidden="true">
            {SCORE_ICONS[score.key]}
          </span>
          <h3 className="text-sm font-semibold text-ink">{t.scoreLabels[score.key]}</h3>
        </div>
        {!unavailable && (
          <span className={`text-lg font-extrabold tabular-nums ${tone.text}`}>
            {localizeNumber(score.value, lang)}%
          </span>
        )}
      </div>

      {unavailable ? (
        <p className="mt-3 text-sm text-ink-soft">{t.report.commentsUnavailable}</p>
      ) : (
        <>
          <ProgressBar value={score.value} polarity={score.polarity} className="mt-3" />
          <ul className="mt-3 space-y-1.5">
            {score.reasons.map((reason) => (
              <li key={reason} className="flex gap-2 text-xs leading-relaxed text-ink-soft">
                <span className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${tone.bar}`} />
                {t.reasons[reason as keyof typeof t.reasons] ?? reason}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
