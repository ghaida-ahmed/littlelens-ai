"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { VideoHeader } from "./VideoHeader";
import { OverallSummary } from "./OverallSummary";
import { ScoreCard } from "./ScoreCard";
import { EducationalValue } from "./EducationalValue";
import { PotentialRisks } from "./PotentialRisks";
import { AiContentSection } from "./AiContentSection";
import { CommentsSection } from "./CommentsSection";
import { FinalRecommendation } from "./FinalRecommendation";
import type { AnalysisResult } from "@/lib/analysis/types";

/** The complete analysis report, assembled from all its sections. */
export function Report({
  result,
  onReset,
}: {
  result: AnalysisResult;
  onReset: () => void;
}) {
  const { t } = useLanguage();

  return (
    <div className="animate-fade-up space-y-6">
      <VideoHeader result={result} onReset={onReset} />

      <OverallSummary result={result} />

      {/* Eight headline scores */}
      <section>
        <div className="mb-3">
          <h2 className="text-lg font-bold text-ink">{t.report.scoresTitle}</h2>
          <p className="text-sm text-ink-soft">{t.report.scoresSubtitle}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {result.scores.map((score) => (
            <ScoreCard key={score.key} score={score} />
          ))}
        </div>
      </section>

      {/* Detailed explanatory sections */}
      <div className="grid gap-6 lg:grid-cols-2">
        <EducationalValue educational={result.educational} />
        <AiContentSection ai={result.aiContent} />
        <PotentialRisks risks={result.risks} />
        <CommentsSection comments={result.comments} />
      </div>

      <FinalRecommendation recommendation={result.recommendation} />
    </div>
  );
}
