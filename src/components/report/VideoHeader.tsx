"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { formatDuration } from "@/lib/utils";
import { Badge } from "../ui/Badge";
import type { AnalysisResult, NoticeCode } from "@/lib/analysis/types";

// Positive notices read as confirmations; the rest are gentle warnings.
const POSITIVE_NOTICES: NoticeCode[] = ["liveData", "aiAnalysis", "transcriptUsed"];

/** Top of the report: thumbnail, title, channel, duration, and status notices. */
export function VideoHeader({
  result,
  onReset,
}: {
  result: AnalysisResult;
  onReset: () => void;
}) {
  const { t, lang } = useLanguage();
  const { meta } = result;
  // Prefer the real title/channel; fall back to the localized mock pool.
  const title = meta.title ?? t.titlePool[meta.titleKey] ?? t.titlePool[0];
  const channel = meta.channel ?? t.channelPool[meta.channelKey] ?? t.channelPool[0];

  return (
    <div className="space-y-4">
      {result.isDemo && (
        <div className="flex items-center gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800 ring-1 ring-inset ring-amber-200">
          <span aria-hidden="true">🧪</span>
          {t.report.demoNotice}
        </div>
      )}

      {result.notices.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {result.dataSource === "live" && (
            <Badge tone="emerald">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              {t.report.liveBadge}
            </Badge>
          )}
          {result.notices.map((notice) => (
            <Badge key={notice} tone={POSITIVE_NOTICES.includes(notice) ? "sky" : "amber"}>
              {t.report.notices[notice]}
            </Badge>
          ))}
        </div>
      )}

      <div className="card flex flex-col gap-5 p-5 sm:flex-row sm:items-center">
        <Thumbnail src={meta.thumbnailUrl} alt={t.report.thumbnailAlt} />

        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
            {t.report.analyzedVideo}
          </p>
          <h1 dir="auto" className="mt-1 text-lg font-bold leading-snug text-ink">
            {title}
          </h1>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge tone="neutral">
              {t.report.channelLabel}: {channel}
            </Badge>
            <Badge tone="neutral">
              ⏱️ {t.report.durationLabel}: {formatDuration(meta.durationSeconds, lang)}
            </Badge>
          </div>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="press shrink-0 self-start rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-700 sm:self-center"
        >
          ↺ {t.report.newAnalysis}
        </button>
      </div>
    </div>
  );
}

/** Thumbnail with a graceful gradient fallback when the image can't load. */
function Thumbnail({ src, alt }: { src: string | null; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex aspect-video w-full shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white sm:w-44">
        <svg viewBox="0 0 24 24" className="h-9 w-9 opacity-90" fill="currentColor" aria-hidden="true">
          <path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 5 12 5 12 5s-7 0-8.9.4A3 3 0 0 0 1 7.5 31 31 0 0 0 .6 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.1C5 19 12 19 12 19s7 0 8.9-.4A3 3 0 0 0 23 16.5 31 31 0 0 0 23.4 12 31 31 0 0 0 23 7.5ZM9.8 15.3V8.7l5.7 3.3-5.7 3.3Z" />
        </svg>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- external YouTube CDN, no key required
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="aspect-video w-full shrink-0 rounded-xl object-cover sm:w-44"
    />
  );
}
