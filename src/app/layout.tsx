import type { Metadata, Viewport } from "next";
import { Inter, Cairo } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";

// Latin UI font.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Arabic UI font (also covers Latin fallback).
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "LittleLens — See content through a child's eyes",
    template: "%s · LittleLens",
  },
  description:
    "LittleLens is an AI-powered YouTube safety analyzer for parents. Paste a video link to check child safety, age suitability, educational value, overstimulation, AI-generated content, and more.",
  applicationName: "LittleLens",
  keywords: [
    "LittleLens",
    "عدسة الطفل",
    "child safety",
    "YouTube",
    "parental control",
    "kids content",
    "AI analysis",
  ],
  authors: [{ name: "LittleLens" }],
  openGraph: {
    title: "LittleLens — See content through a child's eyes",
    description:
      "Paste a YouTube link and check whether the video is safe and age-appropriate for your child.",
    siteName: "LittleLens",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#4f46e5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
