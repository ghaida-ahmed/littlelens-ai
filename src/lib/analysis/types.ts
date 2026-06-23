/**
 * Shared types for the LittleLens analysis engine.
 *
 * The engine is intentionally *language-agnostic*: it produces structured data
 * (numbers + stable string "codes"). The UI/i18n layer turns those codes into
 * human-readable Arabic or English text. This keeps the scoring logic clean and
 * makes it trivial to add languages later or swap the mock for a real AI model.
 */

export type Lang = "en" | "ar";

/** Stable identifiers for each of the eight headline scores. */
export type ScoreKey =
  | "childSafety"
  | "ageSuitability"
  | "educationalValue"
  | "overstimulationRisk"
  | "addictionRisk"
  | "aiGenerated"
  | "musicNoise"
  | "commentSentiment";

/**
 * Whether a higher score is good ("positive") or bad ("risk").
 * The UI uses this to colour progress bars correctly.
 */
export type ScorePolarity = "positive" | "risk";

/** Educational topics a video might teach. `none` means no clear learning value. */
export type EducationalTopic =
  | "language"
  | "numbers"
  | "colors"
  | "socialSkills"
  | "creativity"
  | "problemSolving"
  | "positiveBehavior"
  | "emotionalLearning"
  | "none";

/** Risk identifiers surfaced in the "Potential Risks" section. */
export type RiskCode =
  | "attentionDistraction"
  | "overstimulation"
  | "tooMuchMusic"
  | "veryLongDuration"
  | "repetitiveContent"
  | "noEducationalValue"
  | "badBehavior"
  | "unsafeActions"
  | "aggressiveLanguage"
  | "scaryVisuals"
  | "misleadingContent"
  | "excessiveAiContent"
  | "lowQualityAiAnimation"
  | "bingeWatchingStyle";

export type RiskSeverity = "low" | "medium" | "high";

/** Recommended age band. `none` = not recommended for children. */
export type AgeRating = "3+" | "6+" | "9+" | "13+" | "none";

/** Final parent recommendation. */
export type RecommendationCode =
  | "safe"
  | "supervision"
  | "notYoung"
  | "notRecommended";

export type IntensityLevel = "low" | "moderate" | "high";

/**
 * Raw signals extracted from the video. In this first version they are
 * *simulated* deterministically from the video id (see signals.ts). When the
 * real YouTube Data API + AI analysis are wired in, only this object needs to
 * be produced from real data — the scoring engine stays the same.
 */
export interface VideoSignals {
  durationSeconds: number;
  musicIntensity: IntensityLevel;
  fastSceneChanges: boolean;
  repetitiveContent: boolean;
  /** 0–100 estimate of how much of the video looks AI-generated. */
  aiGeneratedLevel: number;
  lowQualityAiAnimation: boolean;
  badBehavior: boolean;
  unsafeBehavior: boolean;
  aggressiveLanguage: boolean;
  scaryVisuals: boolean;
  misleadingContent: boolean;
  educationalTopics: EducationalTopic[];
  /** Whether comment data could be retrieved. */
  commentsAvailable: boolean;
  positiveCommentPct: number;
  negativeCommentPct: number;
  /** Concern codes mentioned by viewers (see translations `concerns`). */
  commentConcerns: string[];
}

/** Metadata about the analysed video (mock, or real from the YouTube API). */
export interface VideoMeta {
  videoId: string;
  /**
   * Title/channel pool indices used by the *mock* engine to render a localized
   * sample title per language. Ignored when real `title`/`channel` are present.
   */
  titleKey: number;
  channelKey: number;
  durationSeconds: number;
  thumbnailUrl: string | null;
  /** Real video title (present only for live YouTube data). */
  title?: string;
  /** Real channel name (present only for live YouTube data). */
  channel?: string;
  /** Real video description (used as input to the AI; not rendered directly). */
  description?: string;
}

/** A single headline score with the reasons behind it. */
export interface ScoreResult {
  key: ScoreKey;
  value: number;
  polarity: ScorePolarity;
  /** Reason codes resolved to text by the i18n layer (`reasons.*`). */
  reasons: string[];
}

export interface RiskResult {
  code: RiskCode;
  severity: RiskSeverity;
}

export interface AiContentResult {
  percentage: number;
  level: IntensityLevel; // low / moderate / high AI content
  reasons: string[];
}

export interface CommentsResult {
  available: boolean;
  positivePct: number;
  negativePct: number;
  neutralPct: number;
  concerns: string[];
}

export interface EducationalResult {
  score: number;
  topics: EducationalTopic[];
}

export interface AgeResult {
  rating: AgeRating;
  reasons: string[];
}

export interface RecommendationResult {
  code: RecommendationCode;
  reasons: string[];
}

/**
 * Where each part of the analysis came from, surfaced to the UI as small
 * status notices so the parent knows what is live vs. estimated.
 */
export type NoticeCode =
  | "liveData" // metadata came from the real YouTube API
  | "aiAnalysis" // signals came from the real AI model
  | "transcriptUsed" // a real transcript/captions were analysed
  | "transcriptUnavailable" // no captions; analysis used metadata + comments
  | "commentsDisabled" // comments are turned off for this video
  | "aiFallback" // AI call failed; rule-based estimate used instead
  | "youtubeFallback"; // YouTube call failed; demo metadata used instead

/** How the underlying data was obtained. */
export type DataSource = "demo" | "live";

/** The full structured report returned by the engine and the API route. */
export interface AnalysisResult {
  meta: VideoMeta;
  /** Overall headline child-safety score (0–100, higher is safer). */
  overallSafety: number;
  scores: ScoreResult[];
  age: AgeResult;
  educational: EducationalResult;
  risks: RiskResult[];
  aiContent: AiContentResult;
  comments: CommentsResult;
  recommendation: RecommendationResult;
  /** True when the result comes from mock data rather than live APIs. */
  isDemo: boolean;
  dataSource: DataSource;
  /** Status notices (live data, transcript availability, fallbacks, …). */
  notices: NoticeCode[];
  analyzedAt: string;
}
