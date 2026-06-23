"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Badge } from "../ui/Badge";
import type { RiskResult, RiskSeverity } from "@/lib/analysis/types";

const SEVERITY_TONE: Record<RiskSeverity, "rose" | "amber" | "sky"> = {
  high: "rose",
  medium: "amber",
  low: "sky",
};

// Full tinted surface per severity (replaces the old side-stripe accent).
const SEVERITY_SURFACE: Record<RiskSeverity, string> = {
  high: "border-rose-200/70 bg-rose-50/60",
  medium: "border-amber-200/70 bg-amber-50/60",
  low: "border-sky-200/70 bg-sky-50/60",
};

const SEVERITY_DOT: Record<RiskSeverity, string> = {
  high: "bg-rose-500",
  medium: "bg-amber-500",
  low: "bg-sky-500",
};

/** "Potential Risks" — clear, plain-language warnings with severities. */
export function PotentialRisks({ risks }: { risks: RiskResult[] }) {
  const { t } = useLanguage();

  return (
    <section className="card p-6">
      <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
        <span aria-hidden="true">⚠️</span>
        {t.report.risksTitle}
      </h2>

      {risks.length === 0 ? (
        <p className="mt-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          ✓ {t.report.risksEmpty}
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {risks.map((risk) => (
            <li
              key={risk.code}
              className={`rounded-xl border p-4 ${SEVERITY_SURFACE[risk.severity]}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${SEVERITY_DOT[risk.severity]}`}
                    aria-hidden="true"
                  />
                  {t.riskLabels[risk.code]}
                </h3>
                <Badge tone={SEVERITY_TONE[risk.severity]}>{t.report.severity[risk.severity]}</Badge>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                {t.riskText[risk.code]}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
