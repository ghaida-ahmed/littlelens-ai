/** Small shared helpers. */

import type { Lang } from "./i18n/translations";

/** Join class names, dropping falsy values. A tiny `clsx` replacement. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Convert Western digits in a string to Arabic-Indic digits. */
export function toArabicDigits(value: string): string {
  const map = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return value.replace(/[0-9]/g, (d) => map[Number(d)]);
}

/** Localize a number for display (Arabic-Indic digits in Arabic). */
export function localizeNumber(value: number, lang: Lang): string {
  const str = String(value);
  return lang === "ar" ? toArabicDigits(str) : str;
}

/** Format a duration in seconds as `m:ss` (or `h:mm:ss`), localized. */
export function formatDuration(totalSeconds: number, lang: Lang): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, "0");

  const base =
    hours > 0
      ? `${hours}:${pad(minutes)}:${pad(seconds)}`
      : `${minutes}:${pad(seconds)}`;

  return lang === "ar" ? toArabicDigits(base) : base;
}
