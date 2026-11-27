"use client";

import React, { useState, useMemo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Scale,
  Sparkles,
  BookOpen,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import {
  MISSELBROOK_EDITORIAL,
  MARGINALIA_NOTES,
  REFERENCES,
  type ClaimCategory,
} from "@/data/content";

const CLAIM_IDS = Object.keys(MARGINALIA_NOTES);

const CATEGORY_META: Record<
  ClaimCategory | "all",
  { label: string; dotClass: string }
> = {
  all: { label: "All 10 Claims", dotClass: "bg-[#1b2024]" },
  evidence: { label: "Data & Evidence", dotClass: "bg-[#d85d4e]" },
  philosophy: { label: "Philosophy & Semantics", dotClass: "bg-[#3d4e59]" },
  policy: { label: "Policy & Equity", dotClass: "bg-[#b47212]" },
};

export function AnnotatedEditorial() {
  const [activeNoteId, setActiveNoteId] = useState<string>("claim-3");
  const [filter, setFilter] = useState<ClaimCategory | "all">("all");
  const [perspective, setPerspective] = useState<"counter" | "steelman">("counter");

  const filteredIds = useMemo(() => {
    if (filter === "all") return CLAIM_IDS;
    return CLAIM_IDS.filter((id) => MARGINALIA_NOTES[id].category === filter);
  }, [filter]);

  const activeNote = MARGINALIA_NOTES[activeNoteId] ?? MARGINALIA_NOTES["claim-1"];
  const currentFilteredIndex = filteredIds.indexOf(activeNote.id);

  const selectNote = (id: string) => {
    setActiveNoteId(id);
    setPerspective("counter");
  };

  const handleFilterChange = (next: ClaimCategory | "all") => {
    setFilter(next);
    if (next !== "all" && MARGINALIA_NOTES[activeNoteId]?.category !== next) {
      const firstMatch = CLAIM_IDS.find((id) => MARGINALIA_NOTES[id].category === next);
      if (firstMatch) setActiveNoteId(firstMatch);
    }
  };

  const stepNote = (delta: number) => {
    const list = filteredIds.length > 0 ? filteredIds : CLAIM_IDS;
    const idx = list.indexOf(activeNote.id);
    const nextIdx = (idx + delta + list.length) % list.length;
    selectNote(list[nextIdx]);
  };

  const relatedRefs = activeNote.refIds
    .map((rid) => REFERENCES.find((r) => r.id === rid))
    .filter(Boolean);

  return (
    <section id="marginalia" className="scroll-mt-20 py-16 sm:py-20 border-t border-[#e5ddd5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#d85d4e] font-semibold mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              Interactive Annotated Text · 10 Claims Audited
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#1b2024]">
              Read Misselbrook’s editorial with live marginalia
            </h2>
            <p className="mt-2.5 text-[15px] text-[#526069] leading-relaxed">
              Click any highlighted passage in the original{" "}
              <a
                href="https://doi.org/10.3399/BJGP.2026.0649"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-[#d85d4e]/50 hover:text-[#d85d4e]"
              >
                December 2026 <em>BJGP</em> editorial
              </a>{" "}
              (reproduced under CC BY 4.0, highlights and annotations added) to inspect the strongest data-backed counter-argument alongside a fair steelman of his position.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {(["all", "evidence", "philosophy", "policy"] as const).map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleFilterChange(cat)}
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                    active
                      ? "bg-[#1b2024] text-white border-[#1b2024] shadow-sm"
                      : "bg-white text-[#3d4e59] border-[#ded5cc] hover:border-[#d85d4e]"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      active ? "bg-[#d85d4e]" : CATEGORY_META[cat].dotClass
                    }`}
                  />
                  {CATEGORY_META[cat].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Column Split: Paper Editorial Left + Sticky Marginalia Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Annotated Original Editorial */}
          <article className="lg:col-span-7 bg-white rounded-2xl border border-[#e5ddd5] shadow-[0_8px_30px_rgba(27,32,36,0.04)] overflow-hidden">
            {/* BJGP-inspired Top Strip */}
            <div className="flex items-stretch justify-between border-b border-[#ece5dd] bg-[#fcfaf7] px-6 sm:px-8 pt-0 pb-4">
              <div>
                <div className="inline-flex items-stretch mb-4">
                  <span className="bg-[#4b5a63] text-white text-xs font-bold tracking-wide px-3.5 py-1.5">
                    Original Editorial (CC BY 4.0)
                  </span>
                  <span className="bg-[#dc6d60] w-2.5" />
                </div>
                <h3 className="font-serif text-2xl sm:text-[28px] leading-tight text-[#d85d4e] font-normal">
                  Why shouldn’t AI write for academic journals?
                </h3>
                <p className="mt-1.5 text-xs text-[#526069] font-mono">
                  David Misselbrook · Br J Gen Pract Dec 2026; 76(773): 534–535
                </p>
              </div>
            </div>

            <div className="px-6 sm:px-9 py-7 space-y-5 font-serif text-[16.5px] leading-[1.78] text-[#22272b]">
              {MISSELBROOK_EDITORIAL.map((block) => (
                <div
                  key={block.id}
                  className={
                    block.isAcknowledgements
                      ? "mt-6 p-5 rounded-xl bg-[#f6e8e4]/70 border border-[#e5c4bc] font-sans text-sm leading-relaxed"
                      : ""
                  }
                >
                  {block.heading && (
                    <h4
                      className={
                        block.isAcknowledgements
                          ? "font-mono text-xs uppercase tracking-wider font-bold text-[#3d4e59] mb-2"
                          : "font-sans text-base font-bold text-[#d85d4e] mt-6 mb-2 tracking-tight"
                      }
                    >
                      {block.heading}
                    </h4>
                  )}
                  <p>
                    {block.segments.map((seg, i) => {
                      if (seg.type === "text" || !seg.noteId) {
                        return <React.Fragment key={i}>{seg.content}</React.Fragment>;
                      }
                      const note = MARGINALIA_NOTES[seg.noteId];
                      const isDimmed =
                        filter !== "all" && note.category !== filter;
                      const isActive = activeNote.id === seg.noteId;
                      return (
                        <mark
                          key={i}
                          role="button"
                          tabIndex={0}
                          data-category={note.category}
                          data-active={isActive ? "true" : "false"}
                          onClick={() => selectNote(seg.noteId!)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              selectNote(seg.noteId!);
                            }
                          }}
                          className={`marginalia-mark ${
                            isDimmed ? "opacity-35" : "opacity-100"
                          }`}
                          title={`Click to inspect Claim #${note.number}: ${note.shortTitle}`}
                        >
                          {seg.content}
                          <span className="mark-badge">{note.number}</span>
                        </mark>
                      );
                    })}
                  </p>
                </div>
              ))}

              <div className="pt-4 border-t border-[#ece5dd] font-sans text-xs text-[#69757e] flex flex-wrap items-center justify-between gap-2">
                <span>
                  Source text © David Misselbrook (2026), licensed under{" "}
                  <a
                    href="https://creativecommons.org/licenses/by/4.0/"
                    target="_blank"
                    rel="noreferrer"
                    className="underline hover:text-[#d85d4e]"
                  >
                    CC BY 4.0
                  </a>
                  ; highlights and marginalia annotations added.
                </span>
                <a
                  href="/misselbrook_bjgp_2026.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#3d4e59] hover:text-[#d85d4e]"
                >
                  View original BJGP PDF <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </article>

          {/* RIGHT: Sticky Interactive Marginalia Inspector */}
          <aside className="lg:col-span-5 lg:sticky lg:top-20 space-y-4">
            {/* Quick Claim Jump Strip */}
            <div className="bg-white rounded-xl border border-[#e5ddd5] p-3 flex items-center justify-between gap-2 shadow-sm">
              <div className="flex flex-wrap gap-1.5">
                {CLAIM_IDS.map((id) => {
                  const n = MARGINALIA_NOTES[id];
                  const isActive = id === activeNote.id;
                  const matchesFilter = filter === "all" || n.category === filter;
                  return (
                    <button
                      key={id}
                      onClick={() => selectNote(id)}
                      className={`w-7 h-7 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#d85d4e] text-white shadow-sm scale-105"
                          : matchesFilter
                          ? "bg-[#f6f1ec] text-[#3d4e59] hover:bg-[#e9dfd6]"
                          : "bg-[#faf7f3] text-[#b4bec5] opacity-45"
                      }`}
                      title={`Claim ${n.number}: ${n.shortTitle}`}
                    >
                      {n.number}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => stepNote(-1)}
                  aria-label="Previous claim"
                  className="p-1.5 rounded-lg border border-[#e5ddd5] hover:bg-[#f6f1ec] text-[#3d4e59] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => stepNote(1)}
                  aria-label="Next claim"
                  className="p-1.5 rounded-lg border border-[#e5ddd5] hover:bg-[#f6f1ec] text-[#3d4e59] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Active Marginalia Card */}
            <div className="bg-white rounded-2xl border border-[#e5ddd5] shadow-[0_12px_36px_rgba(27,32,36,0.06)] overflow-hidden">
              {/* Top Header */}
              <div className="bg-[#1b2024] text-white px-6 py-5">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#f3a89e]">
                    Marginalia #{activeNote.number} of 10
                    {currentFilteredIndex >= 0 && filter !== "all"
                      ? ` · ${currentFilteredIndex + 1}/${filteredIds.length} in filter`
                      : ""}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[#d85d4e] text-white">
                    {activeNote.verdict}
                  </span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-medium leading-snug">
                  {activeNote.shortTitle}
                </h3>
                <blockquote className="mt-3 pl-3 border-l-2 border-[#d85d4e] text-xs text-white/75 italic leading-relaxed">
                  “{activeNote.excerpt}”
                </blockquote>
              </div>

              {/* Key Empirical Callout */}
              <div className="bg-[#f6e8e4] border-b border-[#e8cdc6] px-6 py-4 flex items-center gap-4">
                <div className="font-mono text-2xl sm:text-[26px] font-bold text-[#b84234] shrink-0 tracking-tight">
                  {activeNote.keyStat.value}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#1b2024] leading-snug">
                    {activeNote.keyStat.label}
                  </div>
                  <div className="text-[11px] font-mono text-[#6e5652] mt-0.5">
                    {activeNote.keyStat.source}
                  </div>
                </div>
              </div>

              {/* Counter vs Steelman Toggle */}
              <div className="px-6 pt-5">
                <div className="grid grid-cols-2 p-1 rounded-xl bg-[#f3eee8] gap-1">
                  <button
                    onClick={() => setPerspective("counter")}
                    className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      perspective === "counter"
                        ? "bg-white text-[#b84234] shadow-sm"
                        : "text-[#526069] hover:text-[#1b2024]"
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Counter-Argument
                  </button>
                  <button
                    onClick={() => setPerspective("steelman")}
                    className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      perspective === "steelman"
                        ? "bg-white text-[#1f7657] shadow-sm"
                        : "text-[#526069] hover:text-[#1b2024]"
                    }`}
                  >
                    <Scale className="w-3.5 h-3.5" />
                    Steelman (For Claim)
                  </button>
                </div>
              </div>

              {/* Argument Content */}
              <div className="px-6 py-5">
                {perspective === "counter" ? (
                  <div>
                    <h4 className="font-sans text-sm font-bold text-[#1b2024] mb-3 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-[#d85d4e] shrink-0 mt-0.5" />
                      {activeNote.counterHeadline}
                    </h4>
                    <ul className="space-y-3">
                      {activeNote.counterPoints.map((pt, idx) => (
                        <li
                          key={idx}
                          className="text-[13.5px] leading-relaxed text-[#2f3940] flex gap-2.5"
                        >
                          <span className="font-mono text-[11px] font-bold text-[#d85d4e] mt-1 shrink-0">
                            0{idx + 1}
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="bg-[#e8f5ef]/70 border border-[#c3e3d4] rounded-xl p-4">
                    <h4 className="font-sans text-sm font-bold text-[#155941] mb-2 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#1f7657] shrink-0 mt-0.5" />
                      {activeNote.steelmanHeadline}
                    </h4>
                    <p className="text-[13.5px] leading-relaxed text-[#1d4537]">
                      {activeNote.steelmanBody}
                    </p>
                  </div>
                )}

                {/* Related Citations */}
                {relatedRefs.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-[#ece5dd]">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#6e7b84] font-semibold mb-2">
                      Supporting Primary Sources
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {relatedRefs.map((ref) =>
                        ref ? (
                          <a
                            key={ref.id}
                            href={ref.url ?? "#references"}
                            target={ref.url ? "_blank" : undefined}
                            rel={ref.url ? "noreferrer" : undefined}
                            className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#faf7f3] border border-[#e5ddd5] text-[#3d4e59] hover:border-[#d85d4e] hover:text-[#d85d4e] transition-colors"
                          >
                            [{ref.id}] {ref.tag}
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        ) : null
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
