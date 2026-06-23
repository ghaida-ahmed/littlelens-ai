/**
 * Video URL parsing + deterministic signal simulation.
 *
 * Until the real YouTube Data API and an AI vision/transcript model are
 * connected, we *simulate* the raw signals. To keep the product feeling real
 * (and so the same link always returns the same report), signals are derived
 * deterministically from the video id via a seeded PRNG — not Math.random().
 */

import type {
  EducationalTopic,
  IntensityLevel,
  VideoMeta,
  VideoSignals,
} from "./types";

/** Number of title/channel options the UI knows how to render per language. */
export const TITLE_POOL_SIZE = 8;
export const CHANNEL_POOL_SIZE = 6;

/**
 * Extract the 11-character YouTube video id from the common URL shapes:
 *   https://www.youtube.com/watch?v=ID
 *   https://youtu.be/ID
 *   https://www.youtube.com/shorts/ID
 *   https://www.youtube.com/embed/ID
 * Returns null if no plausible id is found.
 */
export function extractVideoId(input: string): string | null {
  const raw = input.trim();
  if (!raw) return null;

  // Already looks like a bare id.
  if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) return raw;

  const patterns = [
    /[?&]v=([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /shorts\/([a-zA-Z0-9_-]{11})/,
    /embed\/([a-zA-Z0-9_-]{11})/,
    /\/v\/([a-zA-Z0-9_-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = raw.match(pattern);
    if (match) return match[1];
  }
  return null;
}

/** Deterministic 32-bit hash of a string (FNV-1a style). */
function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/** Mulberry32 seeded PRNG → a function returning floats in [0, 1). */
function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const ALL_TOPICS: EducationalTopic[] = [
  "language",
  "numbers",
  "colors",
  "socialSkills",
  "creativity",
  "problemSolving",
  "positiveBehavior",
  "emotionalLearning",
];

const COMMENT_CONCERNS = [
  "annoying",
  "addictive",
  "scary",
  "inappropriate",
  "lowQuality",
  "useful",
  "tooMuchAds",
];

function pickIntensity(roll: number): IntensityLevel {
  if (roll < 0.34) return "low";
  if (roll < 0.7) return "moderate";
  return "high";
}

/** Build the lightweight metadata object for a video id. */
export function buildVideoMeta(videoId: string): VideoMeta {
  const seed = hashString(videoId);
  const rng = createRng(seed);
  const durationSeconds = Math.round(60 + rng() * 60 * 38); // 1–39 min

  return {
    videoId,
    titleKey: Math.floor(rng() * TITLE_POOL_SIZE),
    channelKey: Math.floor(rng() * CHANNEL_POOL_SIZE),
    durationSeconds,
    // YouTube exposes thumbnails on a predictable CDN path, so this works even
    // without an API key. If the id is fake the <img> simply falls back.
    thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
  };
}

/**
 * Simulate the raw signals for a video. Deterministic for a given id.
 * Replace the body of this function with real API/AI extraction later — the
 * returned shape is all the scoring engine depends on.
 */
export function simulateSignals(meta: VideoMeta): VideoSignals {
  const rng = createRng(hashString(meta.videoId) ^ 0x9e3779b9);

  const durationSeconds = meta.durationSeconds;
  const musicIntensity = pickIntensity(rng());
  const fastSceneChanges = rng() > 0.45;
  const repetitiveContent = rng() > 0.5;
  const aiGeneratedLevel = Math.round(rng() * 100);
  const lowQualityAiAnimation = aiGeneratedLevel > 55 && rng() > 0.45;
  const badBehavior = rng() > 0.72;
  const unsafeBehavior = rng() > 0.82;
  const aggressiveLanguage = rng() > 0.8;
  const scaryVisuals = rng() > 0.85;
  const misleadingContent = rng() > 0.8;

  // Educational topics: 0–3 distinct topics, or none.
  const topicCount = Math.floor(rng() * 4);
  const educationalTopics: EducationalTopic[] = [];
  if (topicCount === 0) {
    educationalTopics.push("none");
  } else {
    const shuffled = [...ALL_TOPICS].sort(() => rng() - 0.5);
    educationalTopics.push(...shuffled.slice(0, topicCount));
  }

  // Comments: usually available.
  const commentsAvailable = rng() > 0.18;
  let positiveCommentPct = 0;
  let negativeCommentPct = 0;
  const commentConcerns: string[] = [];
  if (commentsAvailable) {
    positiveCommentPct = Math.round(35 + rng() * 55); // 35–90
    negativeCommentPct = Math.round(rng() * (100 - positiveCommentPct) * 0.8);
    const concernCount = Math.floor(rng() * 3);
    const shuffledConcerns = [...COMMENT_CONCERNS].sort(() => rng() - 0.5);
    commentConcerns.push(...shuffledConcerns.slice(0, concernCount));
  }

  return {
    durationSeconds,
    musicIntensity,
    fastSceneChanges,
    repetitiveContent,
    aiGeneratedLevel,
    lowQualityAiAnimation,
    badBehavior,
    unsafeBehavior,
    aggressiveLanguage,
    scaryVisuals,
    misleadingContent,
    educationalTopics,
    commentsAvailable,
    positiveCommentPct,
    negativeCommentPct,
    commentConcerns,
  };
}
