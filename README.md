<div align="center">

# 🔍 LittleLens · عدسة الطفل

### See content through a child's eyes · نرى المحتوى بعين الطفل

An AI-powered YouTube content-safety analyzer for parents. Paste a video link
and get a clear, bilingual (English / Arabic) safety report in seconds.

[![Live Demo](https://img.shields.io/badge/Live_Demo-littlelens.vercel.app-4f46e5?style=for-the-badge)](https://littlelens.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)
![Google Gemini](https://img.shields.io/badge/AI-Gemini-8E75B2?logo=googlegemini&logoColor=white)

</div>

---

## 🌐 Live Demo

**👉 [https://littlelens.vercel.app/](https://littlelens.vercel.app/)**

Try it with any YouTube link — or open the app and click **“Try an example.”**
Switch between **English** and **العربية** from the top bar (full RTL support).

---

## 📖 Overview

**LittleLens** helps parents understand what their children are really watching.
A parent pastes a YouTube video URL, clicks **Analyze**, and LittleLens returns a
professional report covering child safety, age suitability, educational value,
overstimulation, addiction risk, AI-generated content, music/noise intensity, and
community feedback — plus a clear recommended age and one plain-language
recommendation.

The app is fully **bilingual** with proper **RTL** support: switch between English
and Modern Standard Arabic at any time and the entire UI _and_ report re-render in
that language.

> The scoring engine is transparent and rule-based — every score traces back to a
> detected signal, never a random number. When API keys are present, signals come
> from the real YouTube data + an AI model; without keys, a realistic deterministic
> demo keeps the product fully functional.

---

## 📸 Screenshots

|                  Landing page                  |                Analysis report                 |
| :--------------------------------------------: | :--------------------------------------------: |
| ![Landing](screenshots/01-landing.png)         | ![Report](screenshots/02-report-overview.png)  |

|                 Detailed scores                |                Potential risks                 |
| :--------------------------------------------: | :--------------------------------------------: |
| ![Scores](screenshots/03-detailed-scores.png)  | ![Risks](screenshots/06-potential-risks.png)   |

|              Arabic interface (RTL)            |                    Mobile                       |
| :--------------------------------------------: | :---------------------------------------------: |
| ![Arabic](screenshots/04-arabic-rtl.png)       | <img src="screenshots/05-mobile.png" width="300" alt="Mobile" /> |

---

## ✨ Features

- **Eight headline scores**, each with a progress bar and a plain explanation:
  Child Safety · Age Suitability · Educational Value · Overstimulation Risk ·
  Addiction Risk · AI-Generated Content · Music/Noise Intensity · Comment Sentiment.
- **Overall safety gauge** and a clear **recommended age** (3+, 6+, 9+, 13+, or
  _Not recommended_) — always with reasons.
- **Educational value** section explaining _what the child may gain_ (language,
  numbers, colors, social skills, creativity, problem solving, positive behavior,
  emotional learning — or none).
- **Potential Risks** section with severities and clear, parent-friendly warnings.
- **Dedicated AI-generated-content** analysis (percentage + Low/Moderate/High).
- **Community feedback** with positive/neutral/negative split and common concerns,
  or a graceful "comments unavailable" message.
- **Final parent recommendation** (Safe / Safe with supervision / Not for young
  children / Not recommended).
- **Bilingual EN/AR** with one-click switching, full **RTL/LTR** layout, and
  Arabic-Indic numerals in Arabic.
- **Transparent, rule-based scoring** — not random; every point traces to a signal.
- **Graceful degradation** — real YouTube + AI when keys exist; deterministic demo
  otherwise. The app never breaks.
- Modern, responsive, accessible dashboard UI (cards, badges, gauges, progress bars).

---

## 🧱 Tech Stack

| Layer        | Choice                                              |
| ------------ | --------------------------------------------------- |
| Framework    | **Next.js 16** (App Router)                         |
| Language     | **TypeScript**                                      |
| Styling      | **Tailwind CSS v4**                                 |
| Backend      | **Next.js Route Handlers** (`/api/analyze`)         |
| Data         | **YouTube Data API v3** (metadata + comments)       |
| AI           | **Google Gemini** (primary) / **OpenAI** (fallback) |
| Fonts        | Inter (Latin) + Cairo (Arabic) via `next/font`      |
| i18n         | Lightweight React Context (no external i18n dep)    |
| Hosting      | **Vercel**                                          |

---

## 🚀 Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open <http://localhost:3000>. No keys are required for the demo.

### 3. Production build

```bash
npm run build && npm start
```

### Scripts

```bash
npm run dev      # start the dev server
npm run build    # production build
npm run start    # run the production build
npm run lint     # lint the codebase
```

---

## 🔑 Environment Variables

All keys are **optional** — with none, LittleLens runs in demo mode. Copy the
example file and add any keys you have:

```bash
cp .env.example .env.local
```

| Variable           | Purpose                                                   | Where to get it                                                                 |
| ------------------ | --------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `YOUTUBE_API_KEY`  | Real video title, description, duration, thumbnail, comments | [Google Cloud Console](https://console.cloud.google.com/) → enable **YouTube Data API v3** → create an API key |
| `GEMINI_API_KEY`   | Real AI content analysis (recommended, free tier)         | [Google AI Studio](https://aistudio.google.com/app/apikey)                      |
| `OPENAI_API_KEY`   | Alternative AI provider (used only if Gemini is empty)    | [OpenAI Platform](https://platform.openai.com/api-keys)                          |
| `GEMINI_MODEL`     | _Optional._ Override the Gemini model (default `gemini-2.5-flash`) | —                                                                       |
| `OPENAI_MODEL`     | _Optional._ Override the OpenAI model (default `gpt-4o-mini`)      | —                                                                       |

> **Security:** `.env.local` is git-ignored and must never be committed. On Vercel,
> configure these under **Project → Settings → Environment Variables**.

### Key combinations

| Keys present               | Behaviour                                                       |
| -------------------------- | -------------------------------------------------------------- |
| _none_                     | Demo mode — deterministic mock data                            |
| `YOUTUBE_API_KEY` only     | Live metadata + comments; content signals estimated by rules   |
| `YOUTUBE_API_KEY` + AI key | Fully live — real metadata, transcript, and AI content analysis |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/analyze/route.ts     # POST endpoint → full analysis result
│   ├── layout.tsx               # fonts, metadata, language provider
│   ├── page.tsx                 # dashboard flow (idle → loading → report)
│   └── globals.css              # design tokens + RTL styles
├── components/
│   ├── Navbar / Footer / Hero / LanguageSwitcher / Logo / UrlInputCard / LoadingState
│   ├── sections/                # HowItWorks · ScoringSection · AboutSection
│   ├── report/                  # Report + all report sub-sections
│   └── ui/                      # Badge · ProgressBar (reusable primitives)
└── lib/
    ├── analysis/
    │   ├── types.ts             # shared TypeScript interfaces
    │   ├── signals.ts           # URL parsing + deterministic demo signals
    │   ├── engine.ts            # the rule-based scoring logic ⭐
    │   ├── youtube.ts           # YouTube Data API (metadata + comments)
    │   ├── transcript.ts        # best-effort caption/transcript extraction
    │   ├── ai.ts                # Gemini / OpenAI structured analysis
    │   └── index.ts             # orchestrator (live → fallback → demo)
    ├── i18n/
    │   ├── translations.ts      # EN + AR dictionary (single source of truth)
    │   └── LanguageContext.tsx  # language state + RTL/LTR handling
    └── utils.ts                 # formatting helpers
```

---

## 🛣️ Roadmap

**Implemented**

- ✅ Real **YouTube Data API** integration (metadata + comments)
- ✅ Best-effort **transcript / caption** extraction
- ✅ Real **comment analysis** via the AI model
- ✅ Real **AI content analysis** — Gemini (primary) or OpenAI
- ✅ Bilingual **English / Arabic** with full **RTL/LTR** support
- ✅ Deployed to **Vercel**

**Planned**

- 🔊 Audio analysis (music/noise intensity measured from the soundtrack)
- 🎞️ Frame / video analysis (scene-change + AI-visual detection from pixels)
- 🧩 Browser extension version (analyze while browsing YouTube)
- 👨‍👩‍👧 Parent accounts with saved history and per-child age profiles

---

<div align="center">
<sub>LittleLens provides guidance only and is not a substitute for parental judgment.</sub>
</div>
