"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { localizeNumber } from "@/lib/utils";
import type { AnalysisResult } from "@/lib/analysis/types";

/** Headline block: overall safety gauge + recommended age. */
export function OverallSummary({ result }: { result: AnalysisResult }) {
  const { t, lang } = useLanguage();
  const overall = result.overallSafety;

  const tone =
    overall >= 70
      ? { ring: "#10b981", text: "text-emerald-600", msg: t.report.overallSafe }
      : overall >= 50
        ? { ring: "#f59e0b", text: "text-amber-600", msg: t.report.overallCaution }
        : { ring: "#f43f5e", text: "text-rose-600", msg: t.report.overallUnsafe };

  return (
    <div className="grid gap-4 md:grid-cols-5">
      {/* Overall safety gauge */}
      <div className="card flex items-center gap-6 p-6 md:col-span-3">
        <Gauge value={overall} color={tone.ring} label={localizeNumber(overall, lang)} />
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-soft">
            {t.report.overallTitle}
          </h2>
          <p className={`mt-1 text-2xl font-extrabold ${tone.text}`}>
            {localizeNumber(overall, lang)}
            <span className="ms-1 text-base font-medium text-ink-soft">
              /{localizeNumber(100, lang)}
            </span>
          </p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-soft">{tone.msg}</p>
        </div>
      </div>

      {/* Recommended age */}
      <div className="card flex flex-col justify-center p-6 md:col-span-2">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-soft">
          {t.report.ageTitle}
        </h2>
        <div className="mt-2 flex items-baseline gap-3">
          <span className="text-3xl font-extrabold text-brand-600">
            {result.age.rating === "none" ? "🚫" : localizeNumber(parseInt(result.age.rating), lang) + "+"}
          </span>
          <span className="text-sm font-semibold text-ink">{t.ageRatings[result.age.rating]}</span>
        </div>
        <div className="mt-3 border-t border-black/5 pt-3">
          <p className="text-xs font-semibold text-ink-soft">{t.report.ageWhy}</p>
          <ul className="mt-1.5 space-y-1">
            {result.age.reasons.map((reason) => (
              <li key={reason} className="flex gap-2 text-xs leading-relaxed text-ink-soft">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-400" />
                {t.reasons[reason as keyof typeof t.reasons] ?? reason}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** Circular progress gauge drawn with SVG. */
function Gauge({ value, color, label }: { value: number; color: string; label: string }) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative h-28 w-28 shrink-0">
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="#eef0f5" strokeWidth="9" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.22,1,0.36,1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-extrabold text-ink">{label}</span>
        <span className="text-[10px] font-medium uppercase tracking-wider text-ink-soft">
          /100
        </span>
      </div>
    </div>
  );
}
