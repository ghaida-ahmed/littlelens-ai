/**
 * Scoring engine.
 *
 * Turns raw {@link VideoSignals} into a structured {@link AnalysisResult}.
 * The logic is rule-based and transparent (NOT random): every point added or
 * removed maps to a detected signal, and every score carries the reason codes
 * that produced it. Tune the constants below to adjust how strict LittleLens is.
 */

import type {
  AgeResult,
  AiContentResult,
  AnalysisResult,
  CommentsResult,
  EducationalResult,
  RecommendationResult,
  RiskResult,
  ScoreResult,
  VideoMeta,
  VideoSignals,
} from "./types";

const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));

/** A "long" video for young children, in seconds. */
const LONG_DURATION = 15 * 60;
const VERY_LONG_DURATION = 25 * 60;

// ---------------------------------------------------------------------------
// Individual scores
// ---------------------------------------------------------------------------

function scoreChildSafety(s: VideoSignals): ScoreResult {
  let value = 100;
  const reasons: string[] = [];

  if (s.unsafeBehavior) {
    value -= 32;
    reasons.push("unsafeActions");
  }
  if (s.badBehavior) {
    value -= 20;
    reasons.push("badBehavior");
  }
  if (s.aggressiveLanguage) {
    value -= 16;
    reasons.push("aggressiveLanguage");
  }
  if (s.scaryVisuals) {
    value -= 16;
    reasons.push("scaryVisuals");
  }
  if (s.misleadingContent) {
    value -= 10;
    reasons.push("misleadingContent");
  }
  if (reasons.length === 0) reasons.push("noHarmfulContent");

  return { key: "childSafety", value: clamp(value), polarity: "positive", reasons };
}

function scoreAgeSuitability(s: VideoSignals): ScoreResult {
  let value = 100;
  const reasons: string[] = [];

  if (s.scaryVisuals) {
    value -= 28;
    reasons.push("scaryVisuals");
  }
  if (s.aggressiveLanguage) {
    value -= 24;
    reasons.push("aggressiveLanguage");
  }
  if (s.unsafeBehavior) {
    value -= 20;
    reasons.push("unsafeActions");
  }
  if (s.badBehavior) {
    value -= 14;
    reasons.push("badBehavior");
  }
  if (s.misleadingContent) {
    value -= 10;
    reasons.push("misleadingContent");
  }
  if (reasons.length === 0) reasons.push("ageFriendly");

  return { key: "ageSuitability", value: clamp(value), polarity: "positive", reasons };
}

function scoreEducationalValue(s: VideoSignals): ScoreResult {
  const hasTopics = !s.educationalTopics.includes("none") && s.educationalTopics.length > 0;
  let value = hasTopics ? 35 + s.educationalTopics.length * 18 : 12;
  const reasons: string[] = [];

  if (hasTopics) {
    reasons.push("teachesConcepts");
  } else {
    reasons.push("noLearningValue");
  }
  if (s.repetitiveContent && !hasTopics) {
    value -= 6;
    reasons.push("repeatsWithoutTeaching");
  }

  return { key: "educationalValue", value: clamp(value), polarity: "positive", reasons };
}

function scoreOverstimulation(s: VideoSignals): ScoreResult {
  let value = 12;
  const reasons: string[] = [];

  if (s.musicIntensity === "high") {
    value += 34;
    reasons.push("continuousMusic");
  } else if (s.musicIntensity === "moderate") {
    value += 16;
  }
  if (s.fastSceneChanges) {
    value += 30;
    reasons.push("fastSceneChanges");
  }
  if (s.repetitiveContent) {
    value += 14;
    reasons.push("repetitiveContent");
  }
  if (reasons.length === 0) reasons.push("calmPacing");

  return { key: "overstimulationRisk", value: clamp(value), polarity: "risk", reasons };
}

function scoreAddiction(s: VideoSignals): ScoreResult {
  let value = 14;
  const reasons: string[] = [];

  if (s.durationSeconds >= VERY_LONG_DURATION) {
    value += 34;
    reasons.push("veryLongDuration");
  } else if (s.durationSeconds >= LONG_DURATION) {
    value += 20;
    reasons.push("longDuration");
  }
  if (s.repetitiveContent) {
    value += 22;
    reasons.push("bingeStyle");
  }
  if (s.fastSceneChanges) {
    value += 16;
    reasons.push("fastReward");
  }
  if (reasons.length === 0) reasons.push("lowAddiction");

  return { key: "addictionRisk", value: clamp(value), polarity: "risk", reasons };
}

function scoreAiGenerated(s: VideoSignals): ScoreResult {
  const value = clamp(s.aiGeneratedLevel);
  const reasons: string[] = [];
  if (value >= 60) reasons.push("syntheticVisuals");
  else if (value >= 35) reasons.push("someAiElements");
  else reasons.push("mostlyHumanMade");
  if (s.lowQualityAiAnimation) reasons.push("lowQualityAnimation");
  return { key: "aiGenerated", value, polarity: "risk", reasons };
}

function scoreMusicNoise(s: VideoSignals): ScoreResult {
  const map = { low: 22, moderate: 55, high: 86 } as const;
  const value = map[s.musicIntensity];
  const reasons: string[] = [`music_${s.musicIntensity}`];
  return { key: "musicNoise", value, polarity: "risk", reasons };
}

function scoreCommentSentiment(s: VideoSignals): ScoreResult {
  if (!s.commentsAvailable) {
    return { key: "commentSentiment", value: 0, polarity: "positive", reasons: ["commentsUnavailable"] };
  }
  const value = clamp(s.positiveCommentPct);
  const reasons: string[] = [];
  if (value >= 70) reasons.push("mostlyPositiveComments");
  else if (value >= 50) reasons.push("mixedComments");
  else reasons.push("mostlyNegativeComments");
  return { key: "commentSentiment", value, polarity: "positive", reasons };
}

// ---------------------------------------------------------------------------
// Derived sections
// ---------------------------------------------------------------------------

function buildEducational(s: VideoSignals, score: ScoreResult): EducationalResult {
  return { score: score.value, topics: s.educationalTopics };
}

function buildRisks(s: VideoSignals): RiskResult[] {
  const risks: RiskResult[] = [];

  if (s.fastSceneChanges) risks.push({ code: "attentionDistraction", severity: "medium" });
  if (s.fastSceneChanges && s.musicIntensity === "high")
    risks.push({ code: "overstimulation", severity: "high" });
  if (s.musicIntensity === "high") risks.push({ code: "tooMuchMusic", severity: "medium" });
  if (s.durationSeconds >= VERY_LONG_DURATION)
    risks.push({ code: "veryLongDuration", severity: "high" });
  else if (s.durationSeconds >= LONG_DURATION)
    risks.push({ code: "veryLongDuration", severity: "medium" });
  if (s.repetitiveContent) risks.push({ code: "repetitiveContent", severity: "low" });
  if (s.educationalTopics.includes("none"))
    risks.push({ code: "noEducationalValue", severity: "medium" });
  if (s.badBehavior) risks.push({ code: "badBehavior", severity: "high" });
  if (s.unsafeBehavior) risks.push({ code: "unsafeActions", severity: "high" });
  if (s.aggressiveLanguage) risks.push({ code: "aggressiveLanguage", severity: "high" });
  if (s.scaryVisuals) risks.push({ code: "scaryVisuals", severity: "high" });
  if (s.misleadingContent) risks.push({ code: "misleadingContent", severity: "medium" });
  if (s.aiGeneratedLevel >= 70) risks.push({ code: "excessiveAiContent", severity: "medium" });
  if (s.lowQualityAiAnimation) risks.push({ code: "lowQualityAiAnimation", severity: "medium" });
  if (s.repetitiveContent && s.durationSeconds >= LONG_DURATION)
    risks.push({ code: "bingeWatchingStyle", severity: "medium" });

  return risks;
}

function buildAiContent(s: VideoSignals): AiContentResult {
  const percentage = clamp(s.aiGeneratedLevel);
  const level = percentage >= 60 ? "high" : percentage >= 35 ? "moderate" : "low";
  const reasons: string[] = [];
  if (level === "high") reasons.push("syntheticVisuals", "unnaturalMovement");
  else if (level === "moderate") reasons.push("someAiElements");
  else reasons.push("mostlyHumanMade");
  if (s.lowQualityAiAnimation) reasons.push("lowQualityAnimation");
  if (s.repetitiveContent && percentage >= 50) reasons.push("repetitiveAiStyle");
  return { percentage, level, reasons };
}

function buildComments(s: VideoSignals): CommentsResult {
  if (!s.commentsAvailable) {
    return { available: false, positivePct: 0, negativePct: 0, neutralPct: 0, concerns: [] };
  }
  const positivePct = clamp(s.positiveCommentPct);
  const negativePct = clamp(s.negativeCommentPct);
  const neutralPct = clamp(100 - positivePct - negativePct);
  return { available: true, positivePct, negativePct, neutralPct, concerns: s.commentConcerns };
}

function buildAge(s: VideoSignals, overall: number): AgeResult {
  const reasons: string[] = [];
  let rating: AgeResult["rating"];

  if (s.unsafeBehavior && (s.aggressiveLanguage || s.scaryVisuals)) {
    rating = "none";
    reasons.push("severeUnsafe");
  } else if (s.aggressiveLanguage || s.scaryVisuals) {
    rating = "13+";
    reasons.push("matureContent");
  } else if (s.badBehavior || s.misleadingContent) {
    rating = "9+";
    reasons.push("needsMaturity");
  } else if (
    s.fastSceneChanges ||
    s.musicIntensity === "high" ||
    s.durationSeconds >= LONG_DURATION ||
    s.educationalTopics.includes("none")
  ) {
    rating = "6+";
    reasons.push("stimulatingForToddlers");
  } else {
    rating = "3+";
    reasons.push("gentleContent");
  }

  if (overall < 35 && rating !== "none") {
    rating = "13+";
    reasons.push("lowOverallSafety");
  }

  return { rating, reasons };
}

function buildRecommendation(s: VideoSignals, overall: number): RecommendationResult {
  const reasons: string[] = [];
  let code: RecommendationResult["code"];

  if (s.unsafeBehavior || overall < 35) {
    code = "notRecommended";
    reasons.push("seriousConcerns");
  } else if (overall < 55) {
    code = "notYoung";
    reasons.push("notForYoungChildren");
  } else if (overall < 75) {
    code = "supervision";
    reasons.push("watchTogether");
  } else {
    code = "safe";
    reasons.push("generallySafe");
  }
  return { code, reasons };
}

// ---------------------------------------------------------------------------
// Orchestration
// ---------------------------------------------------------------------------

/** Provenance metadata describing where the analysis data came from. */
export interface Provenance {
  isDemo: boolean;
  dataSource: import("./types").DataSource;
  notices: import("./types").NoticeCode[];
}

/** Run the full scoring pipeline for a video. */
export function analyze(
  meta: VideoMeta,
  signals: VideoSignals,
  provenance: Provenance,
): AnalysisResult {
  const childSafety = scoreChildSafety(signals);
  const ageSuitability = scoreAgeSuitability(signals);
  const educationalValue = scoreEducationalValue(signals);
  const overstimulation = scoreOverstimulation(signals);
  const addiction = scoreAddiction(signals);
  const aiGenerated = scoreAiGenerated(signals);
  const musicNoise = scoreMusicNoise(signals);
  const commentSentiment = scoreCommentSentiment(signals);

  const scores: ScoreResult[] = [
    childSafety,
    ageSuitability,
    educationalValue,
    overstimulation,
    addiction,
    aiGenerated,
    musicNoise,
    commentSentiment,
  ];

  // Weighted overall safety. "Risk" scores are inverted so that, for all
  // contributors, higher = safer.
  const overallSafety = clamp(
    childSafety.value * 0.34 +
      ageSuitability.value * 0.2 +
      educationalValue.value * 0.12 +
      (100 - overstimulation.value) * 0.1 +
      (100 - addiction.value) * 0.1 +
      (100 - aiGenerated.value) * 0.04 +
      (signals.commentsAvailable ? commentSentiment.value : 60) * 0.1,
  );

  return {
    meta,
    overallSafety,
    scores,
    age: buildAge(signals, overallSafety),
    educational: buildEducational(signals, educationalValue),
    risks: buildRisks(signals),
    aiContent: buildAiContent(signals),
    comments: buildComments(signals),
    recommendation: buildRecommendation(signals, overallSafety),
    isDemo: provenance.isDemo,
    dataSource: provenance.dataSource,
    notices: provenance.notices,
    analyzedAt: new Date().toISOString(),
  };
}
