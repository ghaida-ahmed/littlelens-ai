"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const EXAMPLE_URL = "https://www.youtube.com/watch?v=LittleLens1";

interface UrlInputCardProps {
  onAnalyze: (url: string) => void;
  loading: boolean;
  /** Error code surfaced from the page-level state machine. */
  errorKey?: "invalidUrl" | "serverError" | null;
}

/** The YouTube URL input form. Validates lightly and reports errors via props. */
export function UrlInputCard({ onAnalyze, loading, errorKey }: UrlInputCardProps) {
  const { t } = useLanguage();
  const [url, setUrl] = useState("");

  const submit = (value: string) => {
    if (loading) return;
    onAnalyze(value.trim());
  };

  return (
    <div className="card w-full p-5 sm:p-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(url);
        }}
      >
        <label htmlFor="yt-url" className="block text-sm font-semibold text-ink">
          {t.input.label}
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <span className="pointer-events-none absolute inset-y-0 start-3 flex items-center text-ink-soft">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 5 12 5 12 5s-7 0-8.9.4A3 3 0 0 0 1 7.5 31 31 0 0 0 .6 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.1C5 19 12 19 12 19s7 0 8.9-.4A3 3 0 0 0 23 16.5 31 31 0 0 0 23.4 12 31 31 0 0 0 23 7.5ZM9.8 15.3V8.7l5.7 3.3-5.7 3.3Z" />
              </svg>
            </span>
            <input
              id="yt-url"
              type="text"
              inputMode="url"
              dir="ltr"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder={t.input.placeholder}
              className="w-full rounded-xl border border-black/10 bg-white py-3 ps-10 pe-3 text-sm text-ink outline-none transition-colors duration-200 placeholder:text-ink-soft/70 hover:border-black/20 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
              aria-invalid={Boolean(errorKey)}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="press inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Spinner />
                {t.input.analyzing}
              </>
            ) : (
              t.input.button
            )}
          </button>
        </div>
      </form>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-ink-soft">{t.input.helper}</p>
        <button
          type="button"
          onClick={() => {
            setUrl(EXAMPLE_URL);
            submit(EXAMPLE_URL);
          }}
          disabled={loading}
          className="press text-xs font-semibold text-brand-600 underline-offset-2 hover:underline disabled:opacity-60"
        >
          {t.input.tryExample}
        </button>
      </div>

      {errorKey && (
        <p className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700">
          {errorKey === "invalidUrl" ? t.input.invalidUrl : t.input.serverError}
        </p>
      )}
    </div>
  );
}

function Spinner() {
  return (
    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-90"
        fill="currentColor"
        d="M4 12a8 8 0 0 1 8-8V0C5.4 0 0 5.4 0 12h4Z"
      />
    </svg>
  );
}
