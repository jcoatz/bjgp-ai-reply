"use client";

import React, { useState } from "react";
import {
  TrendingDown,
  Award,
  Globe2,
  Clock,
  Info,
  ShieldOff,
  Layers,
} from "lucide-react";

type ScenarioKey = "12m" | "18m" | "plateau";

export function EvidenceCharts() {
  const [scenario, setScenario] = useState<ScenarioKey>("18m");
  const [equityTab, setEquityTab] = useState<"bias" | "survey">("bias");

  // Illustrative grounded-RAG reliability scenarios from a ~2.0% 2026 best-in-class baseline (Vectara HHEM ~1–3%)
  const baseline2026 = 2.0;
  const projectRate = (yearsAhead: number) => {
    if (scenario === "plateau") return baseline2026;
    const halvingMonths = scenario === "12m" ? 12 : 18;
    return Number((baseline2026 * Math.pow(0.5, (yearsAhead * 12) / halvingMonths)).toFixed(2));
  };

  const years = ["2026 (base)", "2027*", "2028*", "2029*"];
  const scenarioSeries = [baseline2026, projectRate(1), projectRate(2), projectRate(3)];
  const rate2029 = scenarioSeries[3];

  const chartW = 480;
  const chartH = 190;
  const padL = 44;
  const padR = 28;
  const padT = 22;
  const padB = 34;

  const xPos = (i: number) =>
    padL + (i / (years.length - 1)) * (chartW - padL - padR);
  const yPos = (val: number) =>
    padT + (1 - val / 3.5) * (chartH - padT - padB);

  const scenarioPath = scenarioSeries
    .map((v, i) => `${i === 0 ? "M" : "L"} ${xPos(i)} ${yPos(v)}`)
    .join(" ");

  return (
    <section id="evidence" className="scroll-mt-20 py-16 sm:py-20 border-t border-[#e5ddd5] bg-[#f5efe8]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#d85d4e] font-semibold mb-2">
            Empirical Evidence · 2023–2026 Studies &amp; Benchmarks
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#1b2024]">
            Six datasets that reframe the debate
          </h2>
          <p className="mt-2.5 text-[15px] text-[#526069] leading-relaxed">
            Policy should track empirical reality—including real caveats and counter-evidence. Explore the evidence on grounded reliability vs. field fabrication, developmental AI peer critique, equity and researcher attitudes, friction costs, detector performance, and systemic risks.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {/* CARD 1: ILLUSTRATIVE GROUNDED-RAG SCENARIOS & FIELD REALITY */}
          <div className="bg-white rounded-2xl border border-[#e5ddd5] p-6 sm:p-7 shadow-[0_6px_24px_rgba(27,32,36,0.04)] flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#1f7657] font-semibold">
                    <TrendingDown className="w-3.5 h-3.5" />
                    Chart 01 · Illustrative Scenario (Not Extrapolated Fact)
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#1b2024] mt-1">
                    Grounded benchmarks vs. unverified field behaviour
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#e8f5ef] text-[#155941] font-mono text-[11px] font-bold shrink-0">
                  0/100 synthetic vignettes (95% CI 0–3%)
                </span>
              </div>

              <p className="text-xs sm:text-[13.5px] text-[#526069] leading-relaxed mb-4">
                Best-in-class grounded summarisation sits around <strong>~1–3%</strong> on Vectara’s HHEM leaderboard (not monotonic: reasoning models like DeepSeek-R1 regressed to 14.3% vs. V3’s 3.9%, and Vectara revised its dataset in 2025), while local RAG scored <strong>0/100 synthetic contrast-media vignettes</strong> (Wada et al. 2025). Explore <em>illustrative</em> 2026–2029 scenarios from a 2.0% baseline—including a plateau:
              </p>

              {/* Interactive Scenario Selector */}
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#faf7f3] border border-[#e5ddd5] rounded-xl px-3.5 py-2.5 mb-4">
                <span className="text-xs font-medium text-[#3d4e59]">
                  Illustrative scenario*:
                </span>
                <div className="flex flex-wrap gap-1">
                  {([
                    { key: "12m", label: "Halve / 12m" },
                    { key: "18m", label: "Halve / 18m" },
                    { key: "plateau", label: "Plateau (no gain)" },
                  ] as const).map((opt) => (
                    <button
                      key={opt.key}
                      onClick={() => setScenario(opt.key)}
                      className={`px-2.5 py-1 rounded-md font-mono text-xs font-semibold transition-all cursor-pointer ${
                        scenario === opt.key
                          ? "bg-[#1b2024] text-white"
                          : "bg-white text-[#526069] border border-[#e0d8cf] hover:border-[#d85d4e]"
                      }`}
                    >
                      {opt.label}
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
                  aria-label="Illustrative grounded-RAG hallucination scenarios from a 2.0% 2026 baseline through 2029, including plateau"
                >
                  {[0, 1, 2, 3].map((val) => (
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

                  <rect
                    x={xPos(0)}
                    y={padT}
                    width={xPos(3) - xPos(0)}
                    height={chartH - padT - padB}
                    fill={scenario === "plateau" ? "#b47212" : "#1f7657"}
                    opacity="0.05"
                  />

                  <path
                    d={scenarioPath}
                    fill="none"
                    stroke={scenario === "plateau" ? "#b47212" : "#1f7657"}
                    strokeWidth="2.8"
                    strokeDasharray="6 4"
                    strokeLinecap="round"
                  />

                  {scenarioSeries.map((v, i) => (
                    <g key={`s-${i}`}>
                      <circle
                        cx={xPos(i)}
                        cy={yPos(v)}
                        r="4.5"
                        fill={i === 0 ? "#d85d4e" : scenario === "plateau" ? "#b47212" : "#1f7657"}
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                      <text
                        x={xPos(i)}
                        y={yPos(v) - 10}
                        textAnchor="middle"
                        className={`text-[10px] font-mono font-bold ${
                          i === 0
                            ? "fill-[#b84234]"
                            : scenario === "plateau"
                            ? "fill-[#8f580a]"
                            : "fill-[#155941]"
                        }`}
                      >
                        {v}%
                      </text>
                    </g>
                  ))}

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

              <div className="mt-2 p-3 rounded-xl bg-[#fdf3df]/70 border border-[#ecd5a7] text-[11.5px] text-[#5e4012] leading-relaxed">
                <strong>Benchmarks ≠ deployed behaviour:</strong> Topaz et al. (<em>Lancet</em> 2026) found fabricated biomedical citations rose &gt;12× over 2023–2026 (4.0 → 56.9 per 10,000 papers; ~1 in 277 papers affected). Even under a 2.0% plateau, unchecked drafts fail—making deterministic reference checks and human verification essential.
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-[#ece5dd] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#68757e]">
              <span>*Illustrative ({rate2029}% by 2029 under selected assumption)</span>
              <span>Sources: [3, 4, 5, 6]</span>
            </div>
          </div>

          {/* CARD 2: HARVARD PEER REVIEW WORKING PAPER */}
          <div className="bg-white rounded-2xl border border-[#e5ddd5] p-6 sm:p-7 shadow-[0_6px_24px_rgba(27,32,36,0.04)] flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#d85d4e] font-semibold">
                    <Award className="w-3.5 h-3.5" />
                    Chart 02 · Harvard IQSS Working Paper (Oct 2026)
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#1b2024] mt-1">
                    AI critique rivalled paid experts in one social-science study
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#f6e8e4] text-[#b84234] font-mono text-xs font-bold shrink-0">
                  26/30 editor judgments
                </span>
              </div>

              <p className="text-xs sm:text-[13.5px] text-[#526069] leading-relaxed mb-5">
                King &amp; Worthington (Harvard IQSS working paper, Oct 2026) compared Claude Opus critiques against <strong>134 paid human reviews across 124 manuscripts</strong> from their quantitative social-science pre-submission service (<em>rapidPeer</em>). Three blinded former journal editors judged 10 manuscript pairs (30 judgments); an AI judge (GPT-5.5) scored the full 134-review set.
              </p>

              {/* Metric 1: Blinded Editor Preference */}
              <div className="space-y-5">
                <div>
                  <div className="flex justify-between items-baseline mb-1.5">
                    <span className="text-xs font-semibold text-[#1b2024]">
                      3 Blinded Former Editors’ Preference (10 Pairs, n = 30 Judgments)
                    </span>
                    <span className="font-mono text-xs font-bold text-[#1f7657]">
                      26/30 (87%) AI vs. 4/30 (13%) Human
                    </span>
                  </div>
                  <div className="h-9 rounded-xl overflow-hidden flex bg-[#f2ede7] font-mono text-xs font-bold">
                    <div
                      className="bg-[#1f7657] text-white flex items-center justify-center transition-all"
                      style={{ width: "87%" }}
                    >
                      Claude Opus · 26/30 (87%)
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
                      Pre-Submission Review Claims Contradicted by Manuscript (Lower is Better)
                    </span>
                    <span className="font-mono text-xs font-bold text-[#b84234]">
                      2.9× Fewer Contradictions
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[#526069]">Paid Human Expert Reviewers (rapidPeer)</span>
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
                        <span className="text-[#526069]">AI Article Reviews (Claude Opus)</span>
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

              {/* Scope & Caveat — Always Visible */}
              <div className="mt-5 p-3.5 rounded-xl bg-[#faf7f3] border border-[#e5ddd5] text-xs text-[#4b5861] leading-relaxed">
                <div className="flex items-center gap-1.5 font-semibold text-[#1b2024] mb-1">
                  <Info className="w-3.5 h-3.5 text-[#3d4e59]" />
                  Scope, caveats &amp; exact BJGP policy
                </div>
                This is a working paper evaluating <em>pre-submission developmental critique</em> in quantitative social sciences (with GPT-5.5 scoring the full 134-review corpus)—not clinical journal gatekeeping. Notably, the <em>BJGP</em> expects human-written reviews and reserves the right to return or strike reviews suspected of AI-generated text, though declared AI tool use is permitted.
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#ece5dd] flex justify-between text-[11px] font-mono text-[#68757e]">
              <span>King &amp; Worthington, Harvard IQSS (Oct 2026)</span>
              <span>Sources: [1, 15]</span>
            </div>
          </div>

          {/* CARD 3: GLOBAL EQUITY & SCIENTIST CONSENSUS */}
          <div className="bg-white rounded-2xl border border-[#e5ddd5] p-6 sm:p-7 shadow-[0_6px_24px_rgba(27,32,36,0.04)] flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#b47212] font-semibold">
                    <Globe2 className="w-3.5 h-3.5" />
                    Chart 03 · Equity &amp; Researcher Attitudes
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#1b2024] mt-1">
                    Who carries the heaviest drafting burden?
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
                    NNES Burden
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
                    As Lawson himself notes, LLMs may help “voices who are unfamiliar and less confident.” Requiring unassisted English prose leaves non-native English-speaking (NNES) researchers—especially those with lower English proficiency—carrying heavy structural friction:
                  </p>

                  {/* 2023 Detector False Positives (explicitly scoped) */}
                  <div className="p-4 rounded-xl bg-[#fdf3df]/70 border border-[#ecd5a7]">
                    <div className="text-xs font-bold text-[#6e4609] mb-2.5">
                      2023-Era GPT Detector False-Positive Rate on Student Essays (Liang et al., Patterns 2023)
                    </div>
                    <div className="space-y-2.5">
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="font-medium text-[#1b2024]">Non-native English writers (TOEFL essays)</span>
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
                    <p className="mt-2 text-[11px] text-[#6e4609]/90 leading-snug">
                      Note: Liang tested 7 detectors from 2023 on student essays, not 2026 Pangram on medical papers (Pangram reports 0/91 TOEFL FPs; see Chart 05).
                    </p>
                  </div>

                  {/* Amano PLOS Biology Stats */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 rounded-xl bg-[#faf7f3] border border-[#e5ddd5] text-center">
                      <div className="font-mono text-lg sm:text-xl font-bold text-[#b84234]">Up to +51%</div>
                      <div className="text-[11px] text-[#526069] mt-0.5 leading-snug">
                        Extra time to write (low-proficiency NNES)
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#faf7f3] border border-[#e5ddd5] text-center">
                      <div className="font-mono text-lg sm:text-xl font-bold text-[#b84234]">Up to 2.5×</div>
                      <div className="text-[11px] text-[#526069] mt-0.5 leading-snug">
                        More language-related rejections
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#faf7f3] border border-[#e5ddd5] text-center">
                      <div className="font-mono text-lg sm:text-xl font-bold text-[#b84234]">12.5×</div>
                      <div className="text-[11px] text-[#526069] mt-0.5 leading-snug">
                        More English revision demands
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-[#6a767f]">
                    Amano et al. (PLOS Biol 2023): survey of 908 environmental scientists; upper-bound figures reflect lower English proficiency groups.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs sm:text-[13.5px] text-[#526069] leading-relaxed">
                    In the May 2025 <em>Nature</em> survey (n &gt; 5,000 researchers) that Misselbrook cites, researchers were genuinely split—strongly accepting AI editing and translation, moderately accepting AI first drafts, and mostly opposing AI-drafted peer review:
                  </p>
                  {[
                    { task: "Translate your paper", ok: 91, no: 9, label: "~91% acceptable*", inferredOk: false },
                    { task: "Edit / polish your paper", ok: 90, no: 10, label: "~90% acceptable*", inferredOk: false },
                    { task: "Write the first draft", ok: 65, no: 35, label: "~65% acceptable*", inferredOk: false },
                    { task: "Draft a peer-review report", ok: 0, no: 60, label: ">60% opposed (<40% acceptable)", inferredOk: true },
                  ].map((row) => (
                    <div key={row.task}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-[#1b2024]">{row.task}</span>
                        <span
                          className={`font-mono font-bold ${
                            !row.inferredOk ? "text-[#1f7657]" : "text-[#b84234]"
                          }`}
                        >
                          {row.label}
                        </span>
                      </div>
                      <div className="h-4 rounded-full bg-[#f3ede7] overflow-hidden flex">
                        {!row.inferredOk ? (
                          <>
                            <div
                              className="bg-[#1f7657] h-full"
                              style={{ width: `${row.ok}%` }}
                            />
                            <div
                              className="bg-[#d85d4e]/80 h-full"
                              style={{ width: `${row.no}%` }}
                            />
                          </>
                        ) : (
                          <div
                            className="bg-[#d85d4e]/85 h-full ml-auto"
                            style={{ width: `${row.no}%` }}
                          />
                        )}
                      </div>
                    </div>
                  ))}
                  <p className="text-[11px] text-[#6a767f]">
                    *Combined % answering acceptable (with or without disclosure) vs. not acceptable in Kwon, <em>Nature</em> 2025 (n &gt; 5,000); respondents also split on whether editing requires disclosure.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-[#ece5dd] flex justify-between text-[11px] font-mono text-[#68757e]">
              <span>Amano 2023 · Liang 2023 · Kwon 2025</span>
              <span>Sources: [1, 9, 12, 13]</span>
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
                    The hidden costs of friction
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-[13.5px] text-[#526069] leading-relaxed mb-5">
                Prose-origin policies focus on visible errors of <em>commission</em> while rarely weighing opportunity costs—unpublished audits, negative results left in desk drawers, and clinician documentation burden.
              </p>

              <div className="grid grid-cols-2 gap-3.5">
                <div className="p-4 rounded-xl bg-[#faf7f3] border border-[#e5ddd5]">
                  <div className="font-mono text-2xl font-bold text-[#1b2024]">~17 years*</div>
                  <div className="text-xs font-semibold text-[#3d4e59] mt-1">
                    Contested translation lag
                  </div>
                  <p className="text-[11px] text-[#66737c] mt-1 leading-snug">
                    Oft-quoted estimate critiqued by Morris et al. (2011) as weak and multi-causal (trials, regulation, implementation).
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#faf7f3] border border-[#e5ddd5]">
                  <div className="font-mono text-2xl font-bold text-[#b84234]">~85%</div>
                  <div className="text-xs font-semibold text-[#3d4e59] mt-1">
                    Avoidable research waste
                  </div>
                  <p className="text-[11px] text-[#66737c] mt-1 leading-snug">
                    Chalmers &amp; Glasziou (2009): includes ~50% of completed studies never published or inadequately reported.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#f6e8e4]/75 border border-[#e5c4bc]">
                  <div className="font-mono text-2xl font-bold text-[#b84234]">$12,850</div>
                  <div className="text-xs font-semibold text-[#3d4e59] mt-1">
                    Top commercial Gold OA fee
                  </div>
                  <p className="text-[11px] text-[#66737c] mt-1 leading-snug">
                    Commercial publishers extract 35–38% margins (note: <em>BJGP</em> itself is non-profit and publishes editorials CC BY).
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#e8f5ef] border border-[#bfe2d2]">
                  <div className="font-mono text-2xl font-bold text-[#155941]">51.9% → 38.8%</div>
                  <div className="text-xs font-semibold text-[#155941] mt-1">
                    Ambient scribe QI survey
                  </div>
                  <p className="text-[11px] text-[#28634d] mt-1 leading-snug">
                    Uncontrolled 30-day pre/post self-report (n=263 completers; Olson 2025). Clinical scribing ≠ manuscript writing.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#ece5dd] flex justify-between text-[11px] font-mono text-[#68757e]">
              <span>Morris 2011 · Chalmers 2009 · Olson 2025</span>
              <span>Sources: [10, 11, 14]</span>
            </div>
          </div>

          {/* CARD 5: DETECTOR EVIDENCE & UNVALIDATED GAPS */}
          <div className="bg-white rounded-2xl border border-[#e5ddd5] p-6 sm:p-7 shadow-[0_6px_24px_rgba(27,32,36,0.04)] flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#b84234] font-semibold">
                    <ShieldOff className="w-3.5 h-3.5" />
                    Chart 05 · Detector Evidence &amp; Limits
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#1b2024] mt-1">
                    Better in 2026 — yet still not a standalone boundary
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#f6e8e4] text-[#b84234] font-mono text-xs font-bold shrink-0">
                  2023–2026 Audits
                </span>
              </div>

              <p className="text-xs sm:text-[13.5px] text-[#526069] leading-relaxed mb-4">
                2026 detectors are stronger than 2023 tools, but three structural problems remain: heavy reliance on vendor claims, <strong>evasion asymmetry</strong> under paraphrasing, and <strong>no independent false-positive audit on edited/translated non-native medical prose</strong>.
              </p>

              {/* Verified Comparison Metrics */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 rounded-xl bg-[#faf7f3] border border-[#e5ddd5]">
                  <div className="font-mono text-sm font-bold text-[#1b2024]">0.0041–0.02%</div>
                  <div className="text-[11px] font-semibold text-[#3d4e59] mt-0.5">
                    Pangram vendor-claimed FPR (per Lawson)
                  </div>
                  <p className="text-[10.5px] text-[#66737c] mt-1 leading-snug">
                    Vendor also reports 0/91 FPs on Liang’s TOEFL set; Van Vlasselaer et al. (2026) found Pangram led peers with rare FPs yet warned never to use scores as standalone proof.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-[#faf7f3] border border-[#e5ddd5]">
                  <div className="font-mono text-sm font-bold text-[#b47212]">Best &lt;80% (2023)</div>
                  <div className="text-[11px] font-semibold text-[#3d4e59] mt-0.5">
                    14 older tools (Weber-Wulff 2023)
                  </div>
                  <p className="text-[10.5px] text-[#66737c] mt-1 leading-snug">
                    None reached 80% accuracy; older tools leaned toward false negatives (missing AI text), creating evasion asymmetry.
                  </p>
                </div>
              </div>

              {/* Exact Verified Bars: Perkins 2024 Baseline vs Adversarial */}
              <div className="space-y-3">
                <div className="text-xs font-semibold text-[#1b2024]">
                  Adversarial Paraphrasing Drop on 2023–24 Detectors (Perkins et al. 2024)
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#3d4e59] font-medium">Unmodified AI baseline accuracy</span>
                    <span className="font-mono font-bold text-[#3d4e59]">39.5%</span>
                  </div>
                  <div className="h-3.5 rounded-full bg-[#f3ede7] overflow-hidden">
                    <div className="h-full bg-[#3d4e59] rounded-full" style={{ width: "39.5%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#3d4e59] font-medium">Post-paraphrasing / adversarial accuracy</span>
                    <span className="font-mono font-bold text-[#b84234]">17.4%</span>
                  </div>
                  <div className="h-3.5 rounded-full bg-[#f3ede7] overflow-hidden">
                    <div className="h-full bg-[#d85d4e] rounded-full" style={{ width: "17.4%" }} />
                  </div>
                </div>
              </div>

              <div className="mt-4 p-3.5 rounded-xl bg-[#faf7f3] border border-[#e5ddd5] text-xs text-[#4b5861] leading-relaxed">
                <strong>Policy context:</strong> Lawson notes <em>BJGP</em>’s detector vendor is GDPR-compliant, does not train on submissions, and is used alongside editorial judgement. The unresolved flaw is epistemic: detectors cannot cleanly separate permitted AI editing/translation from prohibited AI drafting.
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#ece5dd] flex justify-between text-[11px] font-mono text-[#68757e]">
              <span>Weber-Wulff 2023 · Perkins 2024 · Van Vlasselaer 2026</span>
              <span>Sources: [1, 16, 17, 22]</span>
            </div>
          </div>

          {/* CARD 6: STEELMANNING SYSTEMIC RISKS */}
          <div className="bg-white rounded-2xl border border-[#e5ddd5] p-6 sm:p-7 shadow-[0_6px_24px_rgba(27,32,36,0.04)] flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#1f7657] font-semibold">
                    <Layers className="w-3.5 h-3.5" />
                    Chart 06 · Honest Counter-Evidence
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#1b2024] mt-1">
                    Three serious systemic risks we must solve
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#e8f5ef] text-[#155941] font-mono text-xs font-bold shrink-0">
                  Nuance First
                </span>
              </div>

              <p className="text-xs sm:text-[13.5px] text-[#526069] leading-relaxed mb-4">
                Taking the pro-AI position seriously means confronting the strongest objections head-on—and noticing that <em>none</em> of them are solved by prose-origin rules:
              </p>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-[#faf7f3] border border-[#e5ddd5]">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-[#1b2024]">1. Professional Goal Erosion (Nature 2026)</span>
                    <span className="font-mono text-[10px] text-[#b84234] font-semibold">Delacroix · Fan et al.</span>
                  </div>
                  <p className="text-xs text-[#4b5861] leading-relaxed">
                    Helpful AI can quietly narrow professional debate and foster metacognitive laziness. <strong>Fix:</strong> Train adversarial appraisal and open contestation—banning prose leaves AI search &amp; clinical tooling untouched.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#faf7f3] border border-[#e5ddd5]">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-[#1b2024]">2. Recursive Model Collapse (Nature 2024)</span>
                    <span className="font-mono text-[10px] text-[#3d4e59] font-semibold">Shumailov et al.</span>
                  </div>
                  <p className="text-xs text-[#4b5861] leading-relaxed">
                    Models trained recursively without fresh human data lose rare tail events. <strong>Fix:</strong> Open primary raw datasets &amp; provenance metadata—not prose bans.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#faf7f3] border border-[#e5ddd5]">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-[#1b2024]">3. Genre Split &amp; Volume Asymmetry</span>
                    <span className="font-mono text-[10px] text-[#1f7657] font-semibold">Concession &amp; Curation</span>
                  </div>
                  <p className="text-xs text-[#4b5861] leading-relaxed">
                    Reflective essays may prize unassisted voice, and cheaper drafting risks volume floods. <strong>Fix:</strong> Genre-specific norms plus living synthesized evidence—not one blunt rule.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#ece5dd] flex justify-between text-[11px] font-mono text-[#68757e]">
              <span>Delacroix 2026 · Fan 2025 · Shumailov 2024</span>
              <span>Sources: [18, 20, 21]</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
