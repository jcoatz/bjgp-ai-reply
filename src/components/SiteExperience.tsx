"use client";

import React, { useState } from "react";
import {
  FileDown,
  ShieldAlert,
  Sparkles,
  UserCheck,
  Cpu,
  ChevronDown,
  ExternalLink,
  X,
  ArrowRight,
  BookOpen,
  Scale,
} from "lucide-react";
import {
  OBJECTIVE_MODES,
  COUNTER_EDITORIAL_SECTIONS,
  ADDITIONAL_ARGUMENTS,
  RISK_NUANCES,
  HUMAN_ROLES,
  AI_ROLES,
  PUBLISHING_COMPARISON,
  REFERENCES,
} from "@/data/content";
import { AnnotatedEditorial } from "./AnnotatedEditorial";
import { EvidenceCharts } from "./EvidenceCharts";

export function SiteExperience() {
  const [goalMode, setGoalMode] = useState<"patients" | "legacy">("patients");
  const [openRiskIdx, setOpenRiskIdx] = useState<number | null>(0);
  const [showMetaModal, setShowMetaModal] = useState(false);

  const activeGoal = OBJECTIVE_MODES[goalMode];

  return (
    <div className="min-h-screen flex flex-col">
      {/* STICKY EDITORIAL NAVBAR */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#faf7f3]/90 border-b border-[#e5ddd5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <div className="flex items-stretch h-7 rounded overflow-hidden shadow-xs">
              <span className="bg-[#3d4e59] text-white font-sans text-xs font-bold px-2.5 flex items-center tracking-wide">
                Counter-Editorial
              </span>
              <span className="bg-[#d85d4e] w-2" />
            </div>
            <span className="hidden sm:inline font-mono text-[11px] text-[#66737c]">
              in reply to BJGP 76(773):534
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-[#4a5760]">
            <a href="#marginalia" className="hover:text-[#d85d4e] transition-colors">
              Annotated Text
            </a>
            <a href="#evidence" className="hover:text-[#d85d4e] transition-colors">
              The Evidence
            </a>
            <a href="#counter-editorial" className="hover:text-[#d85d4e] transition-colors">
              Full Reply
            </a>
            <a href="#future" className="hover:text-[#d85d4e] transition-colors">
              Future of Journals
            </a>
            <a href="#references" className="hover:text-[#d85d4e] transition-colors">
              References
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowMetaModal(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f6e8e4] border border-[#e5c4bc] text-[11px] font-mono font-semibold text-[#b84234] hover:bg-[#efdad4] transition-colors cursor-pointer"
              title="View full human-AI disclosure & COI"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              BJGP policy: Declined (declared AI prose)
            </button>
            <a
              href="/Why_AI_Should_Help_Write_for_Academic_Journals.pdf"
              download
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1b2024] text-white text-xs font-semibold hover:bg-[#d85d4e] transition-colors shadow-xs"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>PDF</span>
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="paper-grid relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <button
              onClick={() => setShowMetaModal(true)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#e5c4bc] text-xs text-[#3d4e59] shadow-xs mb-6 hover:border-[#d85d4e] transition-colors cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-[#d85d4e] animate-pulse" />
              <span className="font-mono text-[11px]">
                <strong>Meta-Disclosure:</strong> Conceived &amp; verified by J Coates · Drafted iteratively with Gemini 4 Neon
              </span>
              <span className="text-[#d85d4e] font-semibold underline ml-1">COI &amp; Provenance</span>
            </button>

            <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight text-[#d85d4e] leading-[1.08]">
              Why AI <em>should</em> help write for academic journals
            </h1>

            <p className="mt-5 text-lg sm:text-xl text-[#2d363c] leading-relaxed max-w-3xl font-light">
              An interactive marginalia critique of David Misselbrook’s December 2026{" "}
              <em>BJGP</em> editorial—arguing that banning AI prose misreads where the risk lies, entrenches global inequity, and slows the science patients need.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#526069] border-y border-[#e2d9d0] py-3.5">
              <span>
                <strong className="text-[#1b2024] font-semibold">J Coates</strong> &amp;{" "}
                <strong className="text-[#1b2024] font-semibold">Gemini 4 Neon</strong>{" "}
                <span className="text-xs text-[#6e7b84]">
                  (byline as deliberate transparency test, not an ICMJE authorship claim; J Coates is sole accountable human signatory)
                </span>
              </span>
              <span className="font-mono text-xs text-[#707e87]">
                27 November 2026 · Independent Counter-Editorial
              </span>
              <div className="flex items-center gap-3 sm:ml-auto">
                <a
                  href="#marginalia"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#d85d4e] hover:underline"
                >
                  Inspect 10 annotated claims <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="/Why_AI_Should_Help_Write_for_Academic_Journals.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3d4e59] hover:text-[#1b2024]"
                >
                  Open 2-page PDF <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* INTERACTIVE OBJECTIVE FUNCTION TOGGLE */}
          <div className="mt-10 bg-white rounded-2xl border border-[#e5ddd5] shadow-[0_12px_36px_rgba(27,32,36,0.05)] p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 pb-6 border-b border-[#ece5dd]">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#d85d4e] font-semibold">
                  Start with the Objective Function
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1b2024] mt-1">
                  It depends on what you are optimizing for.
                </h2>
              </div>

              <div className="inline-grid grid-cols-1 sm:grid-cols-2 p-1.5 rounded-xl bg-[#f3eee8] gap-1.5 shrink-0">
                <button
                  onClick={() => setGoalMode("patients")}
                  className={`px-4 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer text-left sm:text-center ${
                    goalMode === "patients"
                      ? "bg-[#1f7657] text-white shadow-sm"
                      : "text-[#4c5a63] hover:text-[#1b2024]"
                  }`}
                >
                  Goal A: Patient Health &amp; Verification
                </button>
                <button
                  onClick={() => setGoalMode("legacy")}
                  className={`px-4 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer text-left sm:text-center ${
                    goalMode === "legacy"
                      ? "bg-[#3d4e59] text-white shadow-sm"
                      : "text-[#4c5a63] hover:text-[#1b2024]"
                  }`}
                >
                  Goal B: Integrity via Provenance Rules
                </button>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-sm text-[#4a5760] mb-5">{activeGoal.tagline}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {activeGoal.implications.map((item) => (
                  <div
                    key={item.dimension}
                    className={`rounded-xl p-4 border transition-all ${
                      goalMode === "patients"
                        ? "bg-[#e8f5ef]/55 border-[#c3e2d3]"
                        : "bg-[#f6e8e4]/55 border-[#e5c4bc]"
                    }`}
                  >
                    <div
                      className={`font-mono text-[11px] uppercase tracking-wider font-bold mb-1.5 ${
                        goalMode === "patients" ? "text-[#155941]" : "text-[#b84234]"
                      }`}
                    >
                      {item.dimension}
                    </div>
                    <p className="text-[13px] leading-relaxed text-[#252d33]">
                      {item.outcome}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: INTERACTIVE ANNOTATED EDITORIAL WITH MARGINALIA */}
      <AnnotatedEditorial />

      {/* SECTION 2: SIX EMPIRICAL CHARTS */}
      <EvidenceCharts />

      {/* SECTION 2B: SIX ADDITIONAL WELL-FOUNDED CRITIQUES */}
      <section className="py-14 sm:py-16 border-t border-[#e5ddd5] bg-[#faf7f3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-9">
            <div className="font-mono text-xs uppercase tracking-widest text-[#d85d4e] font-semibold mb-2">
              Deeper Arguments Beyond the Editorial
            </div>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-[#1b2024]">
              Six more reasons prose-origin rules miss the mark
            </h2>
            <p className="mt-2 text-[15px] text-[#526069] leading-relaxed">
              From disability justice and the spell-check-to-drafting continuum to distinguishing plagiarism from disclosed tool use and cross-specialty synthesis, the case against prose-origin rules runs deeper than productivity alone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ADDITIONAL_ARGUMENTS.map((arg) => (
              <div
                key={arg.id}
                className="bg-white rounded-2xl border border-[#e5ddd5] p-6 shadow-xs hover:border-[#d85d4e]/50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block font-mono text-[10px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full bg-[#f6e8e4] text-[#b84234] mb-3">
                    {arg.tag}
                  </span>
                  <h3 className="font-serif text-lg font-medium text-[#1b2024] leading-snug mb-2">
                    {arg.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#4a5760] leading-relaxed">
                    {arg.summary}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#f0e9e1] font-mono text-[11px] text-[#707e87]">
                  Refs: {arg.refs.map((r) => `[${r}]`).join(" ")}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: FULL COUNTER-EDITORIAL + DIVISION OF LABOUR + HONEST RISKS */}
      <section
        id="counter-editorial"
        className="scroll-mt-20 py-16 sm:py-20 border-t border-[#e5ddd5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Full Readable Counter-Editorial */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#e5ddd5] shadow-[0_8px_30px_rgba(27,32,36,0.04)] p-7 sm:p-10">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#d85d4e] font-semibold mb-2">
                <BookOpen className="w-3.5 h-3.5" />
                Full Counter-Editorial Text
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#d85d4e] leading-tight">
                Why AI should help write for academic journals
              </h2>
              <p className="mt-2 font-mono text-xs text-[#66737c] pb-5 border-b border-[#ece5dd]">
                J Coates and Gemini 4 Neon · Full text also available as a 2-page BJGP-styled PDF
              </p>

              <div className="mt-6 space-y-5 font-serif text-[17px] leading-[1.8] text-[#1f2428]">
                {COUNTER_EDITORIAL_SECTIONS.map((sec, sIdx) => (
                  <div key={sIdx}>
                    {sec.heading && (
                      <h3 className="font-sans text-lg font-bold text-[#d85d4e] mt-7 mb-2.5 tracking-tight">
                        {sec.heading}
                      </h3>
                    )}
                    <div className="space-y-4">
                      {sec.paragraphs.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>
                    {/* Insert iconic BJGP pull quote mid-essay */}
                    {sIdx === 2 && (
                      <div className="my-8 py-2">
                        <div className="bjgp-stripe" />
                        <blockquote className="py-5 px-4 text-center font-serif italic text-xl sm:text-2xl text-[#d85d4e] leading-snug">
                          “Medicine’s goal is healthier patients, not artisanal prose. Judge the evidence, the verification, and the reasoning — not whose fingers pressed the keys.”
                        </blockquote>
                        <div className="bjgp-stripe" />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-[#ece5dd] flex flex-wrap items-center justify-between gap-3">
                <a
                  href="/Why_AI_Should_Help_Write_for_Academic_Journals.pdf"
                  download
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#d85d4e] text-white text-sm font-semibold hover:bg-[#b84234] transition-colors shadow-sm"
                >
                  <FileDown className="w-4 h-4" />
                  Download 2-Page BJGP-Style PDF
                </a>
                <button
                  onClick={() => setShowMetaModal(true)}
                  className="text-xs font-mono text-[#526069] underline hover:text-[#d85d4e] cursor-pointer"
                >
                  View Provenance &amp; COI Disclosure
                </button>
              </div>
            </div>

            {/* Right Rail: Division of Labour + Honest Nuance */}
            <div className="lg:col-span-5 space-y-7">
              {/* Humans vs AI True Division of Labour */}
              <div className="bg-white rounded-2xl border border-[#e5ddd5] p-6 shadow-xs">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#1f7657] font-semibold mb-1">
                  Where Humans Actually Matter
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#1b2024] mb-4">
                  Not hand-typing IMRaD boilerplate
                </h3>

                <div className="space-y-4">
                  <div className="rounded-xl bg-[#e8f5ef]/60 border border-[#c3e2d3] p-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#155941] font-mono mb-3">
                      <UserCheck className="w-4 h-4" />
                      Irreplaceable Human Domain
                    </div>
                    <ul className="space-y-2.5">
                      {HUMAN_ROLES.map((r) => (
                        <li key={r.title} className="text-xs leading-relaxed text-[#1f3b31]">
                          <strong className="font-semibold text-[#113025]">{r.title}:</strong>{" "}
                          {r.detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-[#faf7f3] border border-[#e5ddd5] p-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#3d4e59] font-mono mb-3">
                      <Cpu className="w-4 h-4 text-[#d85d4e]" />
                      Human-Directed AI Acceleration
                    </div>
                    <ul className="space-y-2.5">
                      {AI_ROLES.map((r) => (
                        <li key={r.title} className="text-xs leading-relaxed text-[#3a464e]">
                          <strong className="font-semibold text-[#1b2024]">{r.title}:</strong>{" "}
                          {r.detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Honest Risks & Nuance Accordion */}
              <div className="bg-white rounded-2xl border border-[#e5ddd5] p-6 shadow-xs">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#b47212] font-semibold mb-1">
                  <Scale className="w-3.5 h-3.5" />
                  Nuance, Weaknesses &amp; Uncertainties
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#1b2024] mb-2">
                  Real risks require real governance — not bans
                </h3>
                <p className="text-xs text-[#526069] mb-4 leading-relaxed">
                  Rejecting prose-origin rules does not mean naïve techno-utopianism. Click each genuine failure mode to see why prose restrictions miss the mark and what actually works:
                </p>

                <div className="divide-y divide-[#ece5dd] border-t border-[#ece5dd]">
                  {RISK_NUANCES.map((item, idx) => {
                    const isOpen = openRiskIdx === idx;
                    return (
                      <div key={item.risk} className="py-3">
                        <button
                          onClick={() => setOpenRiskIdx(isOpen ? null : idx)}
                          className="w-full flex items-center justify-between gap-2 text-left cursor-pointer group"
                        >
                          <span className="text-sm font-semibold text-[#1b2024] group-hover:text-[#d85d4e] transition-colors">
                            {item.risk}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#6c7982] shrink-0 transition-transform ${
                              isOpen ? "rotate-180 text-[#d85d4e]" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="mt-3 space-y-2 text-xs leading-relaxed">
                            <p className="text-[#3d4e59]">
                              <strong className="text-[#1b2024]">Empirical reality:</strong>{" "}
                              {item.reality}
                            </p>
                            <p className="text-[#8a3328]">
                              <strong>Why a prose ban fails:</strong> {item.whyBanFails}
                            </p>
                            <p className="text-[#155941] bg-[#e8f5ef]/70 p-2.5 rounded-lg">
                              <strong>Better fix:</strong> {item.realFix}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE FUTURE OF ACADEMIC JOURNALS */}
      <section
        id="future"
        className="scroll-mt-20 py-16 sm:py-20 border-t border-[#e5ddd5] bg-[#1b2024] text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#f09084] font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Beyond the 1665 Printing Press
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal leading-tight">
              The closed-door journal ecosystem is inevitably changing
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
              While the <em>BJGP</em> itself is a non-profit RCGP journal publishing open-access CC BY editorials, across commercial publishing publicly funded researchers still do the science and peer review for free while major publishers extract 35–38% profit margins and up to $12,850 per article to lock knowledge inside static PDFs. Defending hand-typed prose defends a 17th-century container while scientific communication moves on.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PUBLISHING_COMPARISON.map((row) => (
              <div
                key={row.dimension}
                className="rounded-2xl bg-white/[0.05] border border-white/10 p-6 flex flex-col justify-between"
              >
                <div className="font-mono text-xs uppercase tracking-wider text-[#f09084] font-bold mb-4">
                  {row.dimension}
                </div>
                <div className="space-y-4">
                  <div className="pl-3.5 border-l-2 border-white/25">
                    <div className="text-[11px] font-mono uppercase text-white/50 mb-1">
                      1665–2026 Legacy Model
                    </div>
                    <p className="text-sm text-white/75 leading-relaxed">{row.legacy}</p>
                  </div>
                  <div className="pl-3.5 border-l-2 border-[#4cc395]">
                    <div className="text-[11px] font-mono uppercase text-[#7de0b7] mb-1">
                      Emerging Open Evidence Ecosystem
                    </div>
                    <p className="text-sm text-white leading-relaxed">{row.future}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: REFERENCES & TRANSPARENCY FOOTER */}
      <footer id="references" className="scroll-mt-20 py-14 bg-[#faf7f3] border-t border-[#e5ddd5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* References */}
            <div className="lg:col-span-8">
              <h2 className="font-serif text-2xl font-medium text-[#1b2024] mb-5">
                References ({REFERENCES.length} Sources)
              </h2>
              <ol className="space-y-2.5 text-xs sm:text-[13px] text-[#3a464e] leading-relaxed">
                {REFERENCES.map((ref) => (
                  <li key={ref.id} className="flex gap-3">
                    <span className="font-mono font-bold text-[#d85d4e] w-5 shrink-0">
                      {ref.id}.
                    </span>
                    <div>
                      <span>{ref.citation} </span>
                      {ref.url && (
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-0.5 font-mono text-[11px] text-[#3d4e59] underline hover:text-[#d85d4e]"
                        >
                          Source <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Blush BJGP-Style Metadata & COI Card */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-[#f6e8e4] border border-[#e5c4bc] p-6 text-xs leading-relaxed text-[#2a3136] space-y-4">
                <div>
                  <div className="font-bold text-sm text-[#1b2024]">J Coates &amp; Gemini 4 Neon</div>
                  <p className="mt-1 text-[#4a3e3c]">
                    Independent interactive counter-editorial responding to Misselbrook D,{" "}
                    <em>Br J Gen Pract</em> 2026; 76(773): 534–535. Gemini 4 Neon is listed in the byline as a deliberate test of transparency norms—not an ICMJE authorship claim; J Coates is the sole accountable human signatory.
                  </p>
                </div>

                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider font-bold text-[#b84234]">
                    Competing Interests
                  </div>
                  <p className="mt-1">
                    J Coates researches AI governance at Google DeepMind, writing in a personal capacity. Google DeepMind develops Gemini; it did not review or fund this piece.
                  </p>
                </div>

                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider font-bold text-[#b84234]">
                    Provenance &amp; Process
                  </div>
                  <p className="mt-1">
                    Conceived, challenged, directed, and signed by J Coates; primary literature retrieved and prose/code drafted iteratively with Gemini 4 Neon. Freely shareable under CC BY 4.0 (note: <em>BJGP</em> itself is a non-profit RCGP journal publishing editorials CC BY).
                  </p>
                </div>

                <div className="pt-3 border-t border-[#dfb7b0] text-[11px] text-[#5e4a47]">
                  <strong>Disclaimer:</strong> Styled in editorial homage to the <em>BJGP</em>; not an official publication of the Royal College of General Practitioners. Original editorial text reproduced under CC BY 4.0 with full attribution (highlights and annotations added).
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* META-TRANSPARENCY & COI MODAL */}
      {showMetaModal && (
        <div
          className="fixed inset-0 z-50 bg-[#1b2024]/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowMetaModal(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full border border-[#e5ddd5] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#1b2024] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#f09084]">
                <ShieldAlert className="w-4 h-4" />
                Exhibit A · Radical Transparency
              </div>
              <button
                onClick={() => setShowMetaModal(false)}
                aria-label="Close modal"
                className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-sm text-[#2d363c] leading-relaxed">
              <p>
                Under the <em>BJGP</em>’s December 2026 principle that authors “should write their own prose” (enforced with detectors alongside editorial judgement), this openly declared AI-drafted response and its accompanying PDF would be declined—however well verified.
              </p>
              <div className="p-4 rounded-xl bg-[#f6e8e4] border border-[#e5c4bc] text-xs space-y-2">
                <p>
                  <strong>Sole Accountable Human Signatory:</strong> J Coates researches AI governance at Google DeepMind, writing in a personal capacity. Google DeepMind develops Gemini; it did not review or fund this piece. J Coates conceived the thesis, directed the argument, and takes full responsibility for every claim.
                </p>
                <p>
                  <strong>AI Collaborator (Not an ICMJE Author):</strong> Gemini 4 Neon is named in the byline as a deliberate test of transparency norms—not an ICMJE authorship claim. It assisted in retrieving literature, drafting prose iteratively under human direction, and building this web application.
                </p>
              </div>
              <p className="text-xs text-[#526069]">
                If you found the arguments substantive and the citations accurate, ask yourself: should a journal decline verified reasoning solely because an AI helped shape the prose?
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
