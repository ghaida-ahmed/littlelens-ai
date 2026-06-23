"use client";

/**
 * Language context: holds the active language, persists the choice, and keeps
 * the <html> `lang`/`dir` attributes in sync so RTL/LTR layout "just works".
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { translations, type Dictionary, type Lang } from "./translations";

interface LanguageContextValue {
  lang: Lang;
  dir: "ltr" | "rtl";
  t: Dictionary;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "littlelens.lang";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // Restore the saved choice on first mount. We keep "en" for SSR + the first
  // client render (so markup matches), then apply the persisted/locale choice.
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const next: Lang | null =
      saved === "en" || saved === "ar"
        ? saved
        : navigator.language?.toLowerCase().startsWith("ar")
          ? "ar"
          : null;
    // Reading browser-only storage on mount is a legitimate effect-driven update.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (next && next !== "en") setLangState(next);
  }, []);

  // Keep the document and storage in sync whenever the language changes.
  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const toggleLang = useCallback(
    () => setLangState((prev) => (prev === "en" ? "ar" : "en")),
    [],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      dir: lang === "ar" ? "rtl" : "ltr",
      t: translations[lang],
      setLang,
      toggleLang,
    }),
    [lang, setLang, toggleLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/** Access the active language, direction, and translation dictionary. */
export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
