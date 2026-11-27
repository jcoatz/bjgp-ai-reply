"use client";

import React, { useState } from "react";
import {
  TrendingDown,
  Award,
  Globe2,
  Clock,
  Info,
} from "lucide-react";

export function EvidenceCharts() {
  const [halvingMonths, setHalvingMonths] = useState<12 | 15 | 18>(15);
  const [showPeerCaveat, setShowPeerCaveat] = useState(false);
  const [equityTab, setEquityTab] = useState<"bias" | "survey">("bias");

  // Projected grounded RAG hallucination rates from 2026 baseline (2.5%) using halving cadence
  const rate2027 = Number((2.5 * Math.pow(0.5, 12 / halvingMonths)).toFixed(2));
  const rate2028 = Number((2.5 * Math.pow(0.5, 24 / halvingMonths)).toFixed(2));
  const rate2029 = Number((2.5 * Math.pow(0.5, 36 / halvingMonths)).toFixed(2));

  // SVG chart coordinates for Hallucination Trajectory (y: 0% -> 32%)
  const years = ["2023", "2024", "2025", "2026", "2027*", "2028*", "2029*"];
  const ragSeries = [15.0, 7.5, 4.5, 2.5, rate2027, rate2028, rate2029];
  const generalSeries = [29.0, 25.0, 20.5, 15.5, null, null, null];

  const chartW = 480;
  const chartH = 210;
  const padL = 42;
  const padR = 24;
  const padT = 18;
  const padB = 34;

  const xPos = (i: number) =>
    padL + (i / (years.length - 1)) * (chartW - padL - padR);
  const yPos = (val: number) =>
    padT + (1 - val / 32) * (chartH - padT - padB);

  const ragActualPath = ragSeries
    .slice(0, 4)
    .map((v, i) => `${i === 0 ? "M" : "L"} ${xPos(i)} ${yPos(v)}`)
    .join(" ");

  const ragProjectedPath = ragSeries
    .slice(3)
    .map((v, i) => `${i === 0 ? "M" : "L"} ${xPos(i + 3)} ${yPos(v)}`)
    .join(" ");

  const generalPath = generalSeries
    .filter((v): v is number => v !== null)
    .map((v, i) => `${i === 0 ? "M" : "L"} ${xPos(i)} ${yPos(v)}`)
    .join(" ");

  return (
    <section id="evidence" className="scroll-mt-20 py-16 sm:py-20 border-t border-[#e5ddd5] bg-[#f5efe8]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#d85d4e] font-semibold mb-2">
            Empirical Evidence · Verified 2023–2026 Data
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#1b2024]">
            Four datasets that dismantle the blanket ban
          </h2>
          <p className="mt-2.5 text-[15px] text-[#526069] leading-relaxed">
            Policy should track empirical reality—not frozen 2023 stereotypes. Explore the trajectories behind hallucination reduction, AI peer review, global linguistic bias, and the invisible human cost of slow science.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {/* CARD 1: HALLUCINATION TRAJECTORY */}
          <div className="bg-white rounded-2xl border border-[#e5ddd5] p-6 sm:p-7 shadow-[0_6px_24px_rgba(27,32,36,0.04)] flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#1f7657] font-semibold">
                    <TrendingDown className="w-3.5 h-3.5" />
                    Chart 01 · Trajectory, Not Snapshot
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#1b2024] mt-1">
                    Grounded hallucination rates are collapsing
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#e8f5ef] text-[#155941] font-mono text-xs font-bold shrink-0">
                  0% Clinical RAG
                </span>
              </div>

              <p className="text-xs sm:text-[13.5px] text-[#526069] leading-relaxed mb-4">
                Vectara’s grounded RAG leaderboard fell from <strong>10–20%</strong> (late 2023) to <strong>1.8–4.5%</strong> (late 2026), while clinical RAG in radiology hit <strong>0%</strong> (<em>npj Digit Med</em> 2025). Adjust the error-halving cadence below to project grounded reliability:
              </p>

              {/* Interactive Halving Cadence Selector */}
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#faf7f3] border border-[#e5ddd5] rounded-xl px-3.5 py-2.5 mb-4">
                <span className="text-xs font-medium text-[#3d4e59]">
                  Assumed error-halving cadence:
                </span>
                <div className="flex gap-1">
                  {([12, 15, 18] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setHalvingMonths(m)}
                      className={`px-2.5 py-1 rounded-md font-mono text-xs font-semibold transition-all cursor-pointer ${
                        halvingMonths === m
                          ? "bg-[#1b2024] text-white"
                          : "bg-white text-[#526069] border border-[#e0d8cf] hover:border-[#d85d4e]"
                      }`}
                    >
                      Every {m}m
                    </button>
                  ))}
                </div>
              </div>

              {/* SVG Chart */}
              <div className="w-full overflow-x-auto">
                <svg
                  viewBox={`0 0 ${chartW} ${chartH}`}
                  className="w-full h-auto"
                  role="img"
                  aria-label="Chart of LLM hallucination rates falling from 2023 to 2026 and projected through 2029"
                >
                  {/* Gridlines */}
                  {[0, 10, 20, 30].map((val) => (
                    <g key={val}>
                      <line
                        x1={padL}
                        x2={chartW - padR}
                        y1={yPos(val)}
                        y2={yPos(val)}
                        stroke="#ebe4dc"
                        strokeDasharray={val === 0 ? undefined : "3 3"}
                      />
                      <text
                        x={padL - 8}
                        y={yPos(val) + 3.5}
                        textAnchor="end"
                        className="fill-[#7d8a93] text-[10px] font-mono"
                      >
                        {val}%
                      </text>
                    </g>
                  ))}

                  {/* Shaded projection zone */}
                  <rect
                    x={xPos(3)}
                    y={padT}
                    width={xPos(6) - xPos(3)}
                    height={chartH - padT - padB}
                    fill="#1f7657"
                    opacity="0.05"
                  />

                  {/* General conversational series */}
                  <path
                    d={generalPath}
                    fill="none"
                    stroke="#8d99a2"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  {generalSeries.map((v, i) =>
                    v !== null ? (
                      <circle
                        key={`g-${i}`}
                        cx={xPos(i)}
                        cy={yPos(v)}
                        r="3.5"
                        fill="#8d99a2"
                      />
                    ) : null
                  )}

                  {/* Grounded RAG actual */}
                  <path
                    d={ragActualPath}
                    fill="none"
                    stroke="#d85d4e"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  {/* Grounded RAG projected */}
                  <path
                    d={ragProjectedPath}
                    fill="none"
                    stroke="#1f7657"
                    strokeWidth="2.6"
                    strokeDasharray="5 4"
                    strokeLinecap="round"
                  />

                  {ragSeries.map((v, i) => (
                    <g key={`r-${i}`}>
                      <circle
                        cx={xPos(i)}
                        cy={yPos(v)}
                        r="4"
                        fill={i <= 3 ? "#d85d4e" : "#1f7657"}
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                      <text
                        x={xPos(i)}
                        y={yPos(v) - 9}
                        textAnchor="middle"
                        className={`text-[9.5px] font-mono font-bold ${
                          i <= 3 ? "fill-[#b84234]" : "fill-[#155941]"
                        }`}
                      >
                        {v}%
                      </text>
                    </g>
                  ))}

                  {/* X labels */}
                  {years.map((yr, i) => (
                    <text
                      key={yr}
                      x={xPos(i)}
                      y={chartH - 10}
                      textAnchor="middle"
                      className="fill-[#526069] text-[10px] font-mono"
                    >
                      {yr}
                    </text>
                  ))}
                </svg>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-[#ece5dd] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#68757e]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#8d99a2]" />
                  Ungrounded chat
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#d85d4e]" />
                  Grounded RAG
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1f7657]" />
                  Projected* ({rate2029}% by 2029)
                </span>
              </div>
              <span>Sources: [4, 5, 6]</span>
            </div>
          </div>

          {/* CARD 2: HARVARD PEER REVIEW STUDY */}
          <div className="bg-white rounded-2xl border border-[#e5ddd5] p-6 sm:p-7 shadow-[0_6px_24px_rgba(27,32,36,0.04)] flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#d85d4e] font-semibold">
                    <Award className="w-3.5 h-3.5" />
                    Chart 02 · Harvard IQSS Study (Oct 2026)
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#1b2024] mt-1">
                    AI reviews beat paid human experts — with 3× fewer errors
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#f6e8e4] text-[#b84234] font-mono text-xs font-bold shrink-0">
                  n = 134 Reviews
                </span>
              </div>

              <p className="text-xs sm:text-[13.5px] text-[#526069] leading-relaxed mb-5">
                King &amp; Worthington (Harvard IQSS, Oct 2026) pitted frontier AI critiques against <strong>134 hand-picked, paid human expert reviews</strong> across 124 manuscripts (88% rated high quality by authors).
              </p>

              {/* Metric 1: Blinded Editor Preference */}
              <div className="space-y-5">
                <div>
                  <div className="flex justify-between items-baseline mb-1.5">
                    <span className="text-xs font-semibold text-[#1b2024]">
                      Blinded Former Journal Editors’ Preference (Head-to-Head)
                    </span>
                    <span className="font-mono text-xs font-bold text-[#1f7657]">
                      87% AI vs. 13% Paid Experts
                    </span>
                  </div>
                  <div className="h-9 rounded-xl overflow-hidden flex bg-[#f2ede7] font-mono text-xs font-bold">
                    <div
                      className="bg-[#1f7657] text-white flex items-center justify-center transition-all"
                      style={{ width: "87%" }}
                    >
                      AI Review · 87%
                    </div>
                    <div
                      className="bg-[#94a0a8] text-white flex items-center justify-center"
                      style={{ width: "13%" }}
                    >
                      13%
                    </div>
                  </div>
                </div>

                {/* Metric 2: Factual Contradictions */}
                <div>
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-xs font-semibold text-[#1b2024]">
                      Factual Claims Contradicted by the Manuscript Itself (Lower is Better)
                    </span>
                    <span className="font-mono text-xs font-bold text-[#b84234]">
                      2.9× Fewer Errors
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[#526069]">Paid Human Expert Reviewers</span>
                        <span className="font-mono font-bold text-[#b84234]">15.9%</span>
                      </div>
                      <div className="h-3.5 rounded-full bg-[#f3ede7] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#d85d4e]"
                          style={{ width: "79.5%" }}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[#526069]">AI Article Reviews</span>
                        <span className="font-mono font-bold text-[#1f7657]">5.5%</span>
                      </div>
                      <div className="h-3.5 rounded-full bg-[#f3ede7] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#1f7657]"
                          style={{ width: "27.5%" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Honest Caveat Accordion */}
              <div className="mt-5">
                <button
                  onClick={() => setShowPeerCaveat((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3d4e59] hover:text-[#d85d4e] cursor-pointer"
                >
                  <Info className="w-3.5 h-3.5" />
                  {showPeerCaveat ? "Hide study scope & nuance" : "Read honest scope & caveat"}
                </button>
                {showPeerCaveat && (
                  <div className="mt-2 p-3.5 rounded-xl bg-[#faf7f3] border border-[#e5ddd5] text-xs text-[#4b5861] leading-relaxed">
                    <strong>Important nuance:</strong> King &amp; Worthington evaluated <em>pre-submission developmental critique</em> (mainly quantitative social sciences), not final accept/reject journal gatekeeping. Human editors remain vital for judging clinical novelty and scope—which makes <em>BJGP</em>’s threat to strike out AI-assisted peer reviews doubly self-defeating.
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#ece5dd] flex justify-between text-[11px] font-mono text-[#68757e]">
              <span>King &amp; Worthington, Harvard IQSS (Oct 2026)</span>
              <span>Source: [15]</span>
            </div>
          </div>

          {/* CARD 3: GLOBAL EQUITY & SCIENTIST CONSENSUS */}
          <div className="bg-white rounded-2xl border border-[#e5ddd5] p-6 sm:p-7 shadow-[0_6px_24px_rgba(27,32,36,0.04)] flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#b47212] font-semibold">
                    <Globe2 className="w-3.5 h-3.5" />
                    Chart 03 · Equity &amp; Consensus
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#1b2024] mt-1">
                    Who actually gets hurt by prose bans?
                  </h3>
                </div>

                <div className="flex p-1 rounded-lg bg-[#f3eee8] text-xs font-semibold">
                  <button
                    onClick={() => setEquityTab("bias")}
                    className={`px-2.5 py-1 rounded-md cursor-pointer transition-all ${
                      equityTab === "bias"
                        ? "bg-white text-[#1b2024] shadow-sm"
                        : "text-[#63717a]"
                    }`}
                  >
                    NNES Bias
                  </button>
                  <button
                    onClick={() => setEquityTab("survey")}
                    className={`px-2.5 py-1 rounded-md cursor-pointer transition-all ${
                      equityTab === "survey"
                        ? "bg-white text-[#1b2024] shadow-sm"
                        : "text-[#63717a]"
                    }`}
                  >
                    Nature Survey
                  </button>
                </div>
              </div>

              {equityTab === "bias" ? (
                <div className="space-y-4">
                  <p className="text-xs sm:text-[13.5px] text-[#526069] leading-relaxed">
                    Enforcing “write your own English prose” with commercial AI detectors disproportionately punishes non-native English-speaking (NNES) clinicians and researchers:
                  </p>

                  {/* Detector False Positives */}
                  <div className="p-4 rounded-xl bg-[#fdf3df]/70 border border-[#ecd5a7]">
                    <div className="text-xs font-bold text-[#6e4609] mb-2.5">
                      Commercial AI Detector False-Positive Rate on Human Writing (Liang et al., Patterns 2023)
                    </div>
                    <div className="space-y-2.5">
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="font-medium text-[#1b2024]">Non-native English writers (TOEFL)</span>
                          <span className="font-mono font-bold text-[#b84234]">61.2% falsely flagged</span>
                        </div>
                        <div className="h-3.5 rounded-full bg-white overflow-hidden">
                          <div className="h-full bg-[#d85d4e] rounded-full" style={{ width: "61.2%" }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="font-medium text-[#1b2024]">Native English writers (US 8th grade)</span>
                          <span className="font-mono font-bold text-[#3d4e59]">5.2% falsely flagged</span>
                        </div>
                        <div className="h-3.5 rounded-full bg-white overflow-hidden">
                          <div className="h-full bg-[#3d4e59] rounded-full" style={{ width: "5.2%" }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Amano PLOS Biology Stats */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 rounded-xl bg-[#faf7f3] border border-[#e5ddd5] text-center">
                      <div className="font-mono text-xl font-bold text-[#b84234]">+50%</div>
                      <div className="text-[11px] text-[#526069] mt-0.5 leading-snug">
                        Extra time to write in English
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#faf7f3] border border-[#e5ddd5] text-center">
                      <div className="font-mono text-xl font-bold text-[#b84234]">2.5×</div>
                      <div className="text-[11px] text-[#526069] mt-0.5 leading-snug">
                        More language rejections
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#faf7f3] border border-[#e5ddd5] text-center">
                      <div className="font-mono text-xl font-bold text-[#b84234]">12.5×</div>
                      <div className="text-[11px] text-[#526069] mt-0.5 leading-snug">
                        More English revision demands
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs sm:text-[13.5px] text-[#526069] leading-relaxed">
                    In the very same May 2025 <em>Nature</em> survey (n &gt; 5,000 researchers) that Misselbrook cites, scientists overwhelmingly accepted disclosed AI assistance:
                  </p>
                  {[
                    { task: "Translate your paper", ok: 91, no: 9 },
                    { task: "Edit / polish your paper", ok: 90, no: 10 },
                    { task: "Summarize other papers", ok: 66, no: 33 },
                    { task: "Write the first draft", ok: 65, no: 35 },
                  ].map((row) => (
                    <div key={row.task}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-[#1b2024]">{row.task}</span>
                        <span className="font-mono font-bold text-[#1f7657]">
                          {row.ok}% acceptable*
                        </span>
                      </div>
                      <div className="h-4 rounded-full bg-[#f3ede7] overflow-hidden flex">
                        <div
                          className="bg-[#1f7657] h-full"
                          style={{ width: `${row.ok}%` }}
                        />
                        <div
                          className="bg-[#d85d4e]/80 h-full"
                          style={{ width: `${row.no}%` }}
                        />
                      </div>
                    </div>
                  ))}
                  <p className="text-[11px] text-[#6a767f]">
                    *Combined % answering “Appropriate” or “Appropriate if AI use / prompts disclosed” vs. “Never appropriate”.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-[#ece5dd] flex justify-between text-[11px] font-mono text-[#68757e]">
              <span>Amano 2023 · Liang 2023 · Kwon 2025</span>
              <span>Sources: [9, 12, 13]</span>
            </div>
          </div>

          {/* CARD 4: COST OF FRICTION & LEGACY PUBLISHING */}
          <div className="bg-white rounded-2xl border border-[#e5ddd5] p-6 sm:p-7 shadow-[0_6px_24px_rgba(27,32,36,0.04)] flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#3d4e59] font-semibold">
                    <Clock className="w-3.5 h-3.5" />
                    Chart 04 · The Opportunity Cost
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#1b2024] mt-1">
                    Slow science &amp; closed doors cost lives
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-[13.5px] text-[#526069] leading-relaxed mb-5">
                Traditional medical ethics fixates on visible errors of <em>commission</em> while ignoring the vast, silent toll of <em>omission</em>—evidence delayed, trials never written up, and clinicians burning out on documentation.
              </p>

              <div className="grid grid-cols-2 gap-3.5">
                <div className="p-4 rounded-xl bg-[#faf7f3] border border-[#e5ddd5]">
                  <div className="font-mono text-2xl font-bold text-[#1b2024]">17 years</div>
                  <div className="text-xs font-semibold text-[#3d4e59] mt-1">
                    Bench-to-bedside lag
                  </div>
                  <p className="text-[11px] text-[#66737c] mt-1 leading-snug">
                    Average time for biomedical discoveries to reach routine clinical care.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#faf7f3] border border-[#e5ddd5]">
                  <div className="font-mono text-2xl font-bold text-[#b84234]">~85%</div>
                  <div className="text-xs font-semibold text-[#3d4e59] mt-1">
                    Avoidable research waste
                  </div>
                  <p className="text-[11px] text-[#66737c] mt-1 leading-snug">
                    Driven heavily by ~50% of completed trials never being published or usable.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#f6e8e4]/75 border border-[#e5c4bc]">
                  <div className="font-mono text-2xl font-bold text-[#b84234]">$12,850</div>
                  <div className="text-xs font-semibold text-[#3d4e59] mt-1">
                    Top Gold OA fee (35–38% margin)
                  </div>
                  <p className="text-[11px] text-[#66737c] mt-1 leading-snug">
                    Commercial publishers extract huge margins while scientists peer-review for free.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#e8f5ef] border border-[#bfe2d2]">
                  <div className="font-mono text-2xl font-bold text-[#155941]">51.9% → 38.8%</div>
                  <div className="text-xs font-semibold text-[#155941] mt-1">
                    Clinician burnout drop
                  </div>
                  <p className="text-[11px] text-[#28634d] mt-1 leading-snug">
                    After 30 days with ambient AI scribes in ambulatory care (JAMA Netw Open 2025).
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#ece5dd] flex justify-between text-[11px] font-mono text-[#68757e]">
              <span>Morris 2011 · Chalmers 2009 · Olson 2025</span>
              <span>Sources: [10, 11, 14]</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
