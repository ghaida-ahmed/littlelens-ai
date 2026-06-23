/**
 * YouTube Data API integration.
 *
 * Fetches real video metadata and comments when `YOUTUBE_API_KEY` is set.
 * Falls back to deterministic mock metadata otherwise, so the app never breaks.
 */

import { buildVideoMeta } from "./signals";
import type { VideoMeta } from "./types";

const API_BASE = "https://www.googleapis.com/youtube/v3";

/** Raw, real data pulled from YouTube and fed into the AI analysis step. */
export interface RealVideoData {
  meta: VideoMeta;
  description: string;
  /** Whether the video declares captions (contentDetails.caption === "true"). */
  captionsDeclared: boolean;
  /** Top-level comment texts (empty if disabled/unavailable). */
  comments: string[];
  /** False when comments are disabled or could not be retrieved. */
  commentsAvailable: boolean;
}

export function hasYouTubeKey(): boolean {
  return Boolean(process.env.YOUTUBE_API_KEY);
}

/** Mock metadata, derived deterministically from the video id. */
export function getMockVideoMeta(videoId: string): VideoMeta {
  return buildVideoMeta(videoId);
}

/** Convert an ISO-8601 duration (e.g. `PT1H2M30S`) to seconds. */
export function parseIsoDuration(iso: string): number {
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return 0;
  const [, h, m, s] = match;
  return Number(h ?? 0) * 3600 + Number(m ?? 0) * 60 + Number(s ?? 0);
}

/** Error thrown when the YouTube API cannot return usable metadata. */
export class YouTubeError extends Error {
  constructor(
    message: string,
    readonly code: "NOT_FOUND" | "REQUEST_FAILED" = "REQUEST_FAILED",
  ) {
    super(message);
    this.name = "YouTubeError";
  }
}

interface YouTubeVideoItem {
  snippet: {
    title: string;
    description: string;
    channelTitle: string;
    thumbnails?: Record<string, { url: string } | undefined>;
  };
  contentDetails: { duration: string; caption?: string };
}

/**
 * Fetch real metadata + comments for a video id. Throws {@link YouTubeError}
 * on failure so the orchestrator can fall back gracefully.
 */
export async function fetchRealVideoData(videoId: string): Promise<RealVideoData> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) throw new YouTubeError("Missing YOUTUBE_API_KEY");

  const url = `${API_BASE}/videos?part=snippet,contentDetails&id=${videoId}&key=${key}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new YouTubeError(`videos.list failed (${res.status})`);
  }

  const data = (await res.json()) as { items?: YouTubeVideoItem[] };
  const item = data.items?.[0];
  if (!item) throw new YouTubeError("Video not found", "NOT_FOUND");

  const { snippet, contentDetails } = item;
  const thumb =
    snippet.thumbnails?.maxres?.url ??
    snippet.thumbnails?.high?.url ??
    snippet.thumbnails?.medium?.url ??
    `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  const meta: VideoMeta = {
    videoId,
    titleKey: 0,
    channelKey: 0,
    durationSeconds: parseIsoDuration(contentDetails.duration),
    thumbnailUrl: thumb,
    title: snippet.title,
    channel: snippet.channelTitle,
    description: snippet.description,
  };

  const { comments, commentsAvailable } = await fetchComments(videoId, key);

  return {
    meta,
    description: snippet.description ?? "",
    captionsDeclared: contentDetails.caption === "true",
    comments,
    commentsAvailable,
  };
}

/**
 * Fetch top-level comments. Returns `commentsAvailable: false` (rather than
 * throwing) when comments are disabled or otherwise unavailable.
 */
async function fetchComments(
  videoId: string,
  key: string,
): Promise<{ comments: string[]; commentsAvailable: boolean }> {
  try {
    const url = `${API_BASE}/commentThreads?part=snippet&videoId=${videoId}&maxResults=50&order=relevance&textFormat=plainText&key=${key}`;
    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) {
      // 403 with reason "commentsDisabled" is the common, expected case.
      return { comments: [], commentsAvailable: false };
    }

    const data = (await res.json()) as {
      items?: Array<{
        snippet: { topLevelComment: { snippet: { textDisplay: string } } };
      }>;
    };

    const comments =
      data.items?.map((i) => i.snippet.topLevelComment.snippet.textDisplay).filter(Boolean) ?? [];

    return { comments, commentsAvailable: comments.length > 0 };
  } catch {
    return { comments: [], commentsAvailable: false };
  }
}
