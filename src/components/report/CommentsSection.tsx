"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Badge } from "../ui/Badge";
import { localizeNumber } from "@/lib/utils";
import type { CommentsResult } from "@/lib/analysis/types";

/** Community feedback: positive/negative split + common viewer concerns. */
export function CommentsSection({ comments }: { comments: CommentsResult }) {
  const { t, lang } = useLanguage();

  return (
    <section className="card p-6">
      <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
        <span aria-hidden="true">💬</span>
        {t.report.commentsTitle}
      </h2>

      {!comments.available ? (
        <p className="mt-4 rounded-lg bg-black/[0.03] px-4 py-3 text-sm font-medium text-ink-soft">
          {t.report.commentsUnavailable}
        </p>
      ) : (
        <>
          {/* Stacked sentiment bar */}
          <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-black/[0.06]">
            <div className="bg-emerald-500" style={{ width: `${comments.positivePct}%` }} />
            <div className="bg-slate-300" style={{ width: `${comments.neutralPct}%` }} />
            <div className="bg-rose-500" style={{ width: `${comments.negativePct}%` }} />
          </div>
          <div className="mt-3 flex flex-wrap gap-4 text-sm">
            <Legend color="bg-emerald-500" label={t.report.commentsPositive} value={`${localizeNumber(comments.positivePct, lang)}%`} />
            <Legend color="bg-slate-300" label={t.report.commentsNeutral} value={`${localizeNumber(comments.neutralPct, lang)}%`} />
            <Legend color="bg-rose-500" label={t.report.commentsNegative} value={`${localizeNumber(comments.negativePct, lang)}%`} />
          </div>

          {comments.concerns.length > 0 && (
            <div className="mt-5 border-t border-black/5 pt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
                {t.report.commentsConcernsLabel}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {comments.concerns.map((concern) => (
                  <Badge key={concern} tone="neutral">
                    {t.concerns[concern as keyof typeof t.concerns] ?? concern}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}

function Legend({ color, label, value }: { color: string; label: string; value: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-ink-soft">
      <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
      <span className="font-medium text-ink">{value}</span>
      {label}
    </span>
  );
}
