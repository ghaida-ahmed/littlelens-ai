import Image from "next/image";
import { BRAND, BRAND_AR } from "@/lib/i18n/translations";

/** LittleLens brand mark: the mascot logo + wordmark with the Arabic name. */
export function Logo({ showArabic = true }: { showArabic?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-brand-50 ring-1 ring-inset ring-black/5">
        <Image
          src="/littlelens-logo.png"
          alt="LittleLens"
          width={40}
          height={40}
          priority
          className="h-full w-full object-cover"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-lg font-bold tracking-tight text-ink">{BRAND}</span>
        {showArabic && (
          <span className="mt-0.5 text-[11px] font-medium text-ink-soft" dir="rtl">
            {BRAND_AR}
          </span>
        )}
      </span>
    </span>
  );
}
