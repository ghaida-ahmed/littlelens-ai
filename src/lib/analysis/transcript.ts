/**
 * Best-effort transcript / caption extraction.
 *
 * The official `captions.download` endpoint requires OAuth2 and video-owner
 * permission, so it can't be used for arbitrary videos. Instead we read the
 * public watch page, find the caption tracks YouTube exposes, and download the
 * timed-text JSON for one track. This works for many videos with public
 * captions and needs no API key or extra dependency.
 *
 * It is intentionally fail-soft: any problem returns `null`, and the caller
 * continues with metadata + comments, surfacing a "transcript unavailable" notice.
 */

const FETCH_HEADERS = {
  // A desktop UA + English locale yields the most reliable caption metadata.
  "User-Agent":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
  "Accept-Language": "en-US,en;q=0.9",
};

interface CaptionTrack {
  baseUrl: string;
  languageCode: string;
  kind?: string;
}

/** Fetch with a hard timeout so a slow request can't hang the analysis. */
async function fetchWithTimeout(url: string, ms = 7000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, {
      headers: FETCH_HEADERS,
      signal: controller.signal,
      cache: "no-store",
    });
  } finally {
    clearTimeout(timer);
  }
}

/** Pick the best track: prefer manual English, then any English, then any track. */
function pickTrack(tracks: CaptionTrack[]): CaptionTrack | null {
  if (tracks.length === 0) return null;
  return (
    tracks.find((t) => t.languageCode?.startsWith("en") && t.kind !== "asr") ??
    tracks.find((t) => t.languageCode?.startsWith("en")) ??
    tracks[0]
  );
}

/**
 * Attempt to extract a plain-text transcript for a video id.
 * Returns the transcript (trimmed to ~8k chars) or `null` if unavailable.
 */
export async function fetchTranscript(videoId: string): Promise<string | null> {
  try {
    const watch = await fetchWithTimeout(
      `https://www.youtube.com/watch?v=${videoId}&hl=en`,
    );
    if (!watch.ok) return null;
    const html = await watch.text();

    // The player response embeds the caption track list as JSON.
    const match = html.match(/"captionTracks":(\[.*?\])/);
    if (!match) return null;

    const tracks = JSON.parse(match[1]) as CaptionTrack[];
    const track = pickTrack(tracks);
    if (!track?.baseUrl) return null;

    const ttRes = await fetchWithTimeout(`${track.baseUrl}&fmt=json3`);
    if (!ttRes.ok) return null;

    const tt = (await ttRes.json()) as {
      events?: Array<{ segs?: Array<{ utf8?: string }> }>;
    };

    const text = (tt.events ?? [])
      .flatMap((e) => e.segs ?? [])
      .map((s) => s.utf8 ?? "")
      .join("")
      .replace(/\s+/g, " ")
      .trim();

    if (!text) return null;
    // Keep the prompt small; the opening minutes are the most informative.
    return text.slice(0, 8000);
  } catch {
    return null;
  }
}
