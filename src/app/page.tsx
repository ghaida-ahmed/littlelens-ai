"use client";

import { useRef, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LoadingState } from "@/components/LoadingState";
import { Report } from "@/components/report/Report";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ScoringSection } from "@/components/sections/ScoringSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { extractVideoId, type AnalysisResult } from "@/lib/analysis";

type Status = "idle" | "loading" | "result";
type ErrorKey = "invalidUrl" | "serverError" | null;

/** Main dashboard page: hero + input, loading state, report, and info sections. */
export default function HomePage() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorKey, setErrorKey] = useState<ErrorKey>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleAnalyze = async (url: string) => {
    setErrorKey(null);

    // Validate client-side first so we never show a spinner for a bad link.
    if (!extractVideoId(url)) {
      setErrorKey("invalidUrl");
      return;
    }

    setStatus("loading");
    setResult(null);
    // Bring the loading/report region into view.
    requestAnimationFrame(() =>
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setErrorKey(data?.error === "INVALID_URL" ? "invalidUrl" : "serverError");
        setStatus("idle");
        return;
      }

      const data: AnalysisResult = await res.json();
      setResult(data);
      setStatus("result");
    } catch {
      setErrorKey("serverError");
      setStatus("idle");
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setResult(null);
    setErrorKey(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <span id="top" />
      <Navbar />
      <main className="flex-1">
        <Hero onAnalyze={handleAnalyze} loading={status === "loading"} errorKey={errorKey} />

        {/* Loading / report region */}
        {(status === "loading" || status === "result") && (
          <section ref={resultRef} className="scroll-mt-20">
            <div className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
              {status === "loading" && <LoadingState />}
              {status === "result" && result && (
                <Report result={result} onReset={handleReset} />
              )}
            </div>
          </section>
        )}

        {/* Marketing / informational sections */}
        <HowItWorks />
        <ScoringSection />
        <AboutSection />
      </main>
      <Footer />
    </>
  );
}
