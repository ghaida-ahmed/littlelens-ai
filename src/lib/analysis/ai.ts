/**
 * AI analysis integration (Gemini preferred, OpenAI supported).
 *
 * The model receives the real title, description, transcript (if any), and
 * comments, and returns a *structured* assessment of the video. We deliberately
 * ask the AI for SIGNALS (booleans / levels / topics / comment sentiment) rather
 * than final scores: the transparent rule-based engine then turns those signals
 * into the eight scores. This keeps scoring consistent and fully bilingual
 * (explanations come from our dictionary, not from one-language model text).
 *
 * Any failure returns `null`, and the orchestrator falls back to the rule-based
 * estimate — the app never breaks.
 */

import type {
  EducationalTopic,
  IntensityLevel,
  VideoSignals,
} from "./types";

export function hasAiKey(): boolean {
  return Boolean(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY);
}

/** Which provider will be used, if any. Gemini wins when both are set. */
export function aiProvider(): "gemini" | "openai" | null {
  if (process.env.GEMINI_API_KEY) return "gemini";
  if (process.env.OPENAI_API_KEY) return "openai";
  return null;
}

export interface AiAnalysisInput {
  title: string;
  description: string;
  durationSeconds: number;
  transcript: string | null;
  comments: string[];
  commentsAvailable: boolean;
}

const TOPICS: EducationalTopic[] = [
  "language",
  "numbers",
  "colors",
  "socialSkills",
  "creativity",
  "problemSolving",
  "positiveBehavior",
  "emotionalLearning",
  "none",
];

const CONCERNS = [
  "annoying",
  "addictive",
  "scary",
  "inappropriate",
  "lowQuality",
  "useful",
  "tooMuchAds",
];

const INTENSITY: IntensityLevel[] = ["low", "moderate", "high"];

/** Shape we ask the model to return (signals, minus the known duration). */
interface RawSignals {
  musicIntensity: string;
  fastSceneChanges: boolean;
  repetitiveContent: boolean;
  aiGeneratedLevel: number;
  lowQualityAiAnimation: boolean;
  badBehavior: boolean;
  unsafeBehavior: boolean;
  aggressiveLanguage: boolean;
  scaryVisuals: boolean;
  misleadingContent: boolean;
  educationalTopics: string[];
  commentsAvailable: boolean;
  positiveCommentPct: number;
  negativeCommentPct: number;
  commentConcerns: string[];
}

function buildPrompt(input: AiAnalysisInput): string {
  const transcriptBlock = input.transcript
    ? `TRANSCRIPT (may be partial):\n${input.transcript}`
    : "TRANSCRIPT: (not available — judge from title, description, and comments)";

  const commentsBlock = input.commentsAvailable
    ? `VIEWER COMMENTS (sample):\n${input.comments.slice(0, 30).map((c) => `- ${c}`).join("\n")}`
    : "VIEWER COMMENTS: (comments are disabled or unavailable)";

  return [
    "You are a child-safety analyst for parents. Assess the following YouTube video for suitability for young children.",
    "Base every judgment on the evidence provided. When evidence is missing or unclear, choose the safer or more neutral option. Do not invent facts.",
    "",
    `TITLE: ${input.title}`,
    `DURATION (seconds): ${input.durationSeconds}`,
    `DESCRIPTION:\n${(input.description || "(empty)").slice(0, 2000)}`,
    "",
    transcriptBlock,
    "",
    commentsBlock,
    "",
    "Return a JSON object with these fields:",
    "- musicIntensity: 'low' | 'moderate' | 'high' (how dominant/continuous background music or noise is)",
    "- fastSceneChanges: boolean (rapid cuts / hyperactive editing)",
    "- repetitiveContent: boolean (loops, repeated songs/scenes)",
    "- aiGeneratedLevel: integer 0-100 (how much looks AI-generated / synthetic)",
    "- lowQualityAiAnimation: boolean (cheap, unnatural AI-style animation)",
    "- badBehavior: boolean (shouting, disrespect, rude behavior modeled)",
    "- unsafeBehavior: boolean (dangerous actions a child might imitate)",
    "- aggressiveLanguage: boolean (harsh/violent/aggressive language)",
    "- scaryVisuals: boolean (frightening or disturbing imagery)",
    "- misleadingContent: boolean (clickbait / title mismatch / deceptive)",
    "- educationalTopics: array from ['language','numbers','colors','socialSkills','creativity','problemSolving','positiveBehavior','emotionalLearning','none'] (use ['none'] if no clear learning value)",
    "- commentsAvailable: boolean",
    "- positiveCommentPct: integer 0-100 (0 if comments unavailable)",
    "- negativeCommentPct: integer 0-100 (0 if comments unavailable)",
    "- commentConcerns: array from ['annoying','addictive','scary','inappropriate','lowQuality','useful','tooMuchAds'] (empty if none/unavailable)",
  ].join("\n");
}

// --- Provider calls -------------------------------------------------------

async function callGemini(prompt: string): Promise<RawSignals | null> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;

  // 2.5-flash has free-tier quota for current keys (2.0-flash is being retired
  // from the free tier). Override with GEMINI_MODEL if needed.
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;

  const body = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.2,
      responseMimeType: "application/json",
      responseSchema: geminiSchema(),
    },
  };

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Gemini failed (${res.status})`);

  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  return text ? (JSON.parse(text) as RawSignals) : null;
}

async function callOpenAI(prompt: string): Promise<RawSignals | null> {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;

  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: "You are a precise analyst that responds only with valid JSON.",
        },
        { role: "user", content: prompt },
      ],
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`OpenAI failed (${res.status})`);

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const text = data.choices?.[0]?.message?.content;
  return text ? (JSON.parse(text) as RawSignals) : null;
}

/** Gemini's OpenAPI-subset response schema, forcing well-typed JSON. */
function geminiSchema() {
  const bool = { type: "BOOLEAN" };
  const int = { type: "INTEGER" };
  return {
    type: "OBJECT",
    properties: {
      musicIntensity: { type: "STRING", enum: INTENSITY },
      fastSceneChanges: bool,
      repetitiveContent: bool,
      aiGeneratedLevel: int,
      lowQualityAiAnimation: bool,
      badBehavior: bool,
      unsafeBehavior: bool,
      aggressiveLanguage: bool,
      scaryVisuals: bool,
      misleadingContent: bool,
      educationalTopics: { type: "ARRAY", items: { type: "STRING", enum: TOPICS } },
      commentsAvailable: bool,
      positiveCommentPct: int,
      negativeCommentPct: int,
      commentConcerns: { type: "ARRAY", items: { type: "STRING", enum: CONCERNS } },
    },
    required: [
      "musicIntensity",
      "fastSceneChanges",
      "repetitiveContent",
      "aiGeneratedLevel",
      "badBehavior",
      "unsafeBehavior",
      "aggressiveLanguage",
      "scaryVisuals",
      "misleadingContent",
      "educationalTopics",
    ],
  };
}

// --- Normalization --------------------------------------------------------

const clampPct = (n: unknown) => Math.max(0, Math.min(100, Math.round(Number(n) || 0)));
const asBool = (v: unknown) => v === true;

/** Coerce a model response into a safe, fully-typed VideoSignals object. */
function normalize(raw: RawSignals, input: AiAnalysisInput): VideoSignals {
  const music = INTENSITY.includes(raw.musicIntensity as IntensityLevel)
    ? (raw.musicIntensity as IntensityLevel)
    : "moderate";

  let topics: EducationalTopic[] = (raw.educationalTopics ?? [])
    .filter((t): t is EducationalTopic => TOPICS.includes(t as EducationalTopic))
    .filter((t) => t !== "none");
  if (topics.length === 0) topics = ["none"];

  const concerns = (raw.commentConcerns ?? []).filter((c) => CONCERNS.includes(c));

  return {
    durationSeconds: input.durationSeconds,
    musicIntensity: music,
    fastSceneChanges: asBool(raw.fastSceneChanges),
    repetitiveContent: asBool(raw.repetitiveContent),
    aiGeneratedLevel: clampPct(raw.aiGeneratedLevel),
    lowQualityAiAnimation: asBool(raw.lowQualityAiAnimation),
    badBehavior: asBool(raw.badBehavior),
    unsafeBehavior: asBool(raw.unsafeBehavior),
    aggressiveLanguage: asBool(raw.aggressiveLanguage),
    scaryVisuals: asBool(raw.scaryVisuals),
    misleadingContent: asBool(raw.misleadingContent),
    educationalTopics: topics,
    // The YouTube layer is the source of truth for comment availability.
    commentsAvailable: input.commentsAvailable,
    positiveCommentPct: input.commentsAvailable ? clampPct(raw.positiveCommentPct) : 0,
    negativeCommentPct: input.commentsAvailable ? clampPct(raw.negativeCommentPct) : 0,
    commentConcerns: input.commentsAvailable ? concerns : [],
  };
}

/**
 * Run the real AI analysis. Returns fully-typed VideoSignals, or `null` if no
 * key is set or the call/parse fails (caller then falls back to rule-based).
 */
export async function analyzeWithAI(input: AiAnalysisInput): Promise<VideoSignals | null> {
  const provider = aiProvider();
  if (!provider) return null;

  const prompt = buildPrompt(input);
  const raw = provider === "gemini" ? await callGemini(prompt) : await callOpenAI(prompt);
  if (!raw) return null;

  return normalize(raw, input);
}
