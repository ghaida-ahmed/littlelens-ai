"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

/** Animated "analyzing" state that steps through the analysis stages. */
export function LoadingState() {
  const { t } = useLanguage();
  const steps = t.loading.steps;
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 420);
    return () => clearInterval(id);
  }, [steps.length]);

  return (
    <div className="card mx-auto max-w-2xl p-8 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50">
        <svg className="h-7 w-7 animate-spin text-brand-600" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 0 1 8-8V0C5.4 0 0 5.4 0 12h4Z" />
        </svg>
      </div>
      <h2 className="mt-5 text-xl font-bold text-ink">{t.loading.title}</h2>
      <p className="mt-1 text-sm text-ink-soft">{t.loading.subtitle}</p>

      <ul className="mx-auto mt-6 max-w-md space-y-2.5 text-start">
        {steps.map((step, index) => {
          const done = index < active;
          const current = index === active;
          return (
            <li
              key={step}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                current ? "bg-brand-50 text-ink" : done ? "text-ink-soft" : "text-ink-soft/50"
              }`}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                  done
                    ? "bg-emerald-500 text-white"
                    : current
                      ? "bg-brand-600 text-white"
                      : "bg-black/[0.06] text-ink-soft"
                }`}
              >
                {done ? "✓" : index + 1}
              </span>
              {step}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
