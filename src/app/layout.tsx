import type { Metadata } from "next";
import { Newsreader, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Why AI Should Help Write for Academic Journals — Interactive Annotated Response",
  description:
    "An interactive marginalia critique of David Misselbrook's December 2026 BJGP editorial and an evidence-backed counter-editorial by J Coates and Gemini 4 Neon.",
  openGraph: {
    title: "Why AI Should Help Write for Academic Journals",
    description:
      "Medicine's goal is healthier patients, not artisanal prose. An interactive annotated response to the BJGP's AI ban by J Coates & Gemini 4 Neon.",
    type: "article",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#d85d4e]/20 selection:text-[#1b2024]">
        {children}
      </body>
    </html>
  );
}
