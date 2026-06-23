import { cn } from "@/lib/utils";
import type { ScorePolarity } from "@/lib/analysis/types";

/**
 * Translate a score + its polarity into a "goodness" value (0–100 where higher
 * is always better), then into a colour. Risk scores are inverted so a high
 * risk shows red, not green.
 */
export function goodness(value: number, polarity: ScorePolarity): number {
  return polarity === "positive" ? value : 100 - value;
}

export function toneClasses(value: number, polarity: ScorePolarity) {
  const g = goodness(value, polarity);
  if (g >= 70) return { bar: "bg-emerald-500", text: "text-emerald-600", soft: "bg-emerald-50" };
  if (g >= 45) return { bar: "bg-amber-500", text: "text-amber-600", soft: "bg-amber-50" };
  return { bar: "bg-rose-500", text: "text-rose-600", soft: "bg-rose-50" };
}

interface ProgressBarProps {
  value: number;
  polarity?: ScorePolarity;
  /** Optional fixed colour class, overriding the polarity-based tone. */
  barClassName?: string;
  className?: string;
}

/** Animated, accessible progress bar. */
export function ProgressBar({
  value,
  polarity = "positive",
  barClassName,
  className,
}: ProgressBarProps) {
  const tone = toneClasses(value, polarity);
  return (
    <div
      className={cn("h-2.5 w-full overflow-hidden rounded-full bg-black/[0.06]", className)}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn("bar-fill animate-bar h-full rounded-full", barClassName ?? tone.bar)}
        style={{ width: `${Math.max(2, value)}%` }}
      />
    </div>
  );
}
