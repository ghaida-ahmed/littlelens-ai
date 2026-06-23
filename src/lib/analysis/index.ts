/**
 * Analysis orchestrator — the single entry point used by the API route.
 *
 * Pipeline (each stage degrades gracefully):
 *   1. YouTube Data API  → real metadata + comments   (or mock metadata)
 *   2. Transcript fetch  → real captions               (or "unavailable" notice)
 *   3. AI model          → structured content signals  (or rule-based estimate)
 *   4. Scoring engine    → the eight scores + report    (always runs)
 *
 * With no API keys, the whole thing runs on the deterministic demo engine, so
 * the app is never broken.
 */

import { analyze, type Provenance } from "./engine";
import { extractVideoId, simulateSignals } from "./signals";
import { analyzeWithAI, hasAiKey } from "./ai";
import {
  fetchRealVideoData,
  getMockVideoMeta,
  hasYouTubeKey,
  type RealVideoData,
} from "./youtube";
import { fetchTranscript } from "./transcript";
import type { AnalysisResult, NoticeCode, VideoMeta, VideoSignals } from "./types";

export { extractVideoId };
export * from "./types";

export interface AnalyzeOptions {
  /** Simulate processing latency so the loading state is visible in the demo. */
  delayMs?: number;
}

/** Analyse a YouTube URL (or bare id) and return the full structured report. */
export async function analyzeUrl(
  url: string,
  options: AnalyzeOptions = {},
): Promise<AnalysisResult> {
  const videoId = extractVideoId(url);
  if (!videoId) throw new Error("INVALID_URL");

  // --- Pure demo path: no keys at all -------------------------------------
  if (!hasYouTubeKey()) {
    if (options.delayMs) await wait(options.delayMs);
    const meta = getMockVideoMeta(videoId);
    const signals = simulateSignals(meta);
    return analyze(meta, signals, demoProvenance());
  }

  // --- Live path ----------------------------------------------------------
  const notices: NoticeCode[] = [];

  // 1) Real metadata + comments (fall back to mock metadata on failure).
  let realData: RealVideoData | null = null;
  let meta: VideoMeta;
  try {
    realData = await fetchRealVideoData(videoId);
    meta = realData.meta;
    notices.push("liveData");
  } catch {
    notices.push("youtubeFallback");
    meta = getMockVideoMeta(videoId);
  }

  if (realData && !realData.commentsAvailable) notices.push("commentsDisabled");

  // 2) Transcript (only meaningful when we have a real video).
  let transcript: string | null = null;
  if (realData) {
    transcript = await fetchTranscript(videoId);
    notices.push(transcript ? "transcriptUsed" : "transcriptUnavailable");
  }

  // 3) AI content signals (only when we have real content + an AI key).
  let signals: VideoSignals | null = null;
  if (realData && hasAiKey()) {
    try {
      signals = await analyzeWithAI({
        title: meta.title ?? "",
        description: realData.description,
        durationSeconds: meta.durationSeconds,
        transcript,
        comments: realData.comments,
        commentsAvailable: realData.commentsAvailable,
      });
    } catch {
      signals = null;
    }
    notices.push(signals ? "aiAnalysis" : "aiFallback");
  }

  // 4) Rule-based fallback signals, blended with any real metadata we have.
  if (!signals) {
    signals = simulateSignals(meta);
    if (realData) {
      signals.durationSeconds = meta.durationSeconds;
      signals.commentsAvailable = realData.commentsAvailable;
      if (!realData.commentsAvailable) {
        signals.positiveCommentPct = 0;
        signals.negativeCommentPct = 0;
        signals.commentConcerns = [];
      }
    }
  }

  const provenance: Provenance = {
    isDemo: !realData,
    dataSource: realData ? "live" : "demo",
    notices,
  };

  return analyze(meta, signals, provenance);
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function demoProvenance(): Provenance {
  return { isDemo: true, dataSource: "demo", notices: [] };
}
