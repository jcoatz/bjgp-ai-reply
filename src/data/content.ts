export type ClaimCategory = "evidence" | "philosophy" | "policy";

export interface MarginaliaNote {
  id: string;
  number: number;
  shortTitle: string;
  category: ClaimCategory;
  verdict: string;
  excerpt: string;
  counterHeadline: string;
  counterPoints: string[];
  steelmanHeadline: string;
  steelmanBody: string;
  keyStat: {
    value: string;
    label: string;
    source: string;
  };
  refIds: number[];
}

export interface TextSegment {
  type: "text" | "highlight";
  content: string;
  noteId?: string;
}

export interface EditorialParagraph {
  id: string;
  heading?: string;
  isPullQuote?: boolean;
  isAcknowledgements?: boolean;
  segments: TextSegment[];
}

export interface ReferenceItem {
  id: number;
  citation: string;
  url?: string;
  tag: string;
}

export const REFERENCES: ReferenceItem[] = [
  {
    id: 1,
    citation:
      "Lawson E. Artificial intelligence and the BJGP: developing policy. Br J Gen Pract 2026; 76(773): 532–533.",
    url: "https://doi.org/10.3399/bjgp26X746925",
    tag: "BJGP Policy",
  },
  {
    id: 2,
    citation:
      "Misselbrook D. Why shouldn’t AI write for academic journals? Br J Gen Pract 2026; 76(773): 534–535 (Open Access CC BY 4.0).",
    url: "https://doi.org/10.3399/BJGP.2026.0649",
    tag: "Target Editorial",
  },
  {
    id: 3,
    citation:
      "Topaz M, Roguin N, Gupta P, et al. Fabricated citations: an audit across 2.5 million biomedical papers. Lancet 2026; 407(10541): 1779–1781.",
    url: "https://doi.org/10.1016/S0140-6736(26)00603-3",
    tag: "Citation Audit",
  },
  {
    id: 4,
    citation:
      "Vectara. Hallucination Evaluation Model (HHEM) Leaderboard (industry benchmark repository, 2023–2026; dataset revised 2025).",
    url: "https://github.com/vectara/hallucination-leaderboard",
    tag: "HHEM Benchmark",
  },
  {
    id: 5,
    citation:
      "Wada A, Tanaka Y, Nishizawa M, et al. Retrieval-augmented generation elevates local LLM quality in radiology contrast media consultation. npj Digit Med 2025.",
    url: "https://doi.org/10.1038/s41746-025-01802-z",
    tag: "Radiology RAG",
  },
  {
    id: 6,
    citation:
      "Kalai AT, Nachum O, Vempala SS, Zhang E. Why language models hallucinate. arXiv preprint 2025; arXiv:2509.04664.",
    url: "https://arxiv.org/abs/2509.04664",
    tag: "Calibrated Abstention",
  },
  {
    id: 7,
    citation:
      "Kosmyna N, Hauptmann E, Tong Yuan Y, et al. Your brain on ChatGPT: accumulation of cognitive debt when using an AI assistant for essay writing task. arXiv preprint 2025 (un-peer-reviewed; n=54, n=18 crossover).",
    url: "https://arxiv.org/abs/2506.08872",
    tag: "EEG Preprint",
  },
  {
    id: 8,
    citation:
      "Noy S, Zhang W. Experimental evidence on the productivity effects of generative artificial intelligence. Science 2023; 381(6654): 187–192.",
    url: "https://doi.org/10.1126/science.adh2586",
    tag: "Productivity RCT",
  },
  {
    id: 9,
    citation:
      "Kwon D. Is it OK for AI to write science papers? Nature survey shows researchers are split. Nature 2025; 641: 574–578.",
    url: "https://doi.org/10.1038/d41586-025-01463-8",
    tag: "Researcher Survey",
  },
  {
    id: 10,
    citation:
      "Morris ZS, Wooding S, Grant J. The answer is 17 years, what is the question: understanding time lags in translational research. J R Soc Med 2011; 104(12): 510–520.",
    url: "https://doi.org/10.1258/jrsm.2011.110180",
    tag: "Translation Lag",
  },
  {
    id: 11,
    citation:
      "Chalmers I, Glasziou P. Avoidable waste in the production and reporting of research evidence. Lancet 2009; 374(9683): 86–89.",
    url: "https://doi.org/10.1016/S0140-6736(09)60329-9",
    tag: "Research Waste",
  },
  {
    id: 12,
    citation:
      "Amano T, Ramírez-Castañeda V, Berdejo-Espinola V, et al. The manifold costs of being a non-native English speaker in science. PLOS Biol 2023; 21(7): e3002184.",
    url: "https://doi.org/10.1371/journal.pbio.3002184",
    tag: "Global Equity",
  },
  {
    id: 13,
    citation:
      "Liang W, Yuksekgonul M, Mao Y, Wu E, Zou J. GPT detectors are biased against non-native English writers. Patterns 2023; 4(7): 100779.",
    url: "https://doi.org/10.1016/j.patter.2023.100779",
    tag: "2023 Detector Bias",
  },
  {
    id: 14,
    citation:
      "Olson KD, Meeker D, Troup M, et al. Use of ambient AI scribes to reduce administrative burden and professional burnout. JAMA Netw Open 2025; 8(10): e2534976.",
    url: "https://doi.org/10.1001/jamanetworkopen.2025.34976",
    tag: "Ambient Scribes QI",
  },
  {
    id: 15,
    citation:
      "King G, Worthington S. AI article reviews dominate human peer reviews at their best: evidence and policy choices. Harvard University IQSS working paper, Oct 2026.",
    url: "https://gking.harvard.edu/peerless/",
    tag: "Harvard Working Paper",
  },
  {
    id: 16,
    citation:
      "Weber-Wulff D, Anohina-Naumeca A, Bjelobaba S, et al. Testing of detection tools for AI-generated text. Int J Educ Integr 2023; 19: 26.",
    url: "https://doi.org/10.1007/s40979-023-00146-z",
    tag: "2023 Detector Audit",
  },
  {
    id: 17,
    citation:
      "Perkins M, Roe J, Vu BH, et al. Simple techniques to bypass GenAI text detectors: implications for inclusive education. Int J Educ Technol High Educ 2024; 21: 53.",
    url: "https://doi.org/10.1186/s41239-024-00487-w",
    tag: "Detector Bypass",
  },
  {
    id: 18,
    citation:
      "Shumailov I, Shumaylov Z, Zhao Y, et al. AI models collapse when trained on recursively generated data. Nature 2024; 631: 755–759.",
    url: "https://doi.org/10.1038/s41586-024-07566-y",
    tag: "Model Collapse",
  },
  {
    id: 19,
    citation:
      "Swanson DR. Undiscovered public knowledge. Libr Q 1986; 56(2): 103–118.",
    url: "https://doi.org/10.1086/601720",
    tag: "Knowledge Synthesis",
  },
  {
    id: 20,
    citation:
      "Delacroix S. The hidden costs of ‘helpful’ AI. Nature 2026; 652(8108): 9.",
    url: "https://doi.org/10.1038/d41586-026-00966-2",
    tag: "Goal Erosion",
  },
  {
    id: 21,
    citation:
      "Fan Y, Tang L, Le H, et al. Beware of metacognitive laziness: effects of generative artificial intelligence on learning motivation, processes, and performance. Br J Educ Technol 2025; 56(2): 489–530.",
    url: "https://doi.org/10.1111/bjet.13544",
    tag: "Metacognitive Laziness",
  },
  {
    id: 22,
    citation:
      "Van Vlasselaer M, Van Droogenbroeck F, Spruyt B. Who wrote this? Evaluating the reliability of AI detection tools in higher education. Int J Educ Integr 2026; 22: 16.",
    url: "https://doi.org/10.1007/s40979-026-00226-w",
    tag: "2026 Detector Audit",
  },
  {
    id: 23,
    citation:
      "British Dyslexia Association. What is dyslexia? (Estimating ~10% UK prevalence).",
    url: "https://www.bdadyslexia.org.uk/dyslexia/about-dyslexia/what-is-dyslexia",
    tag: "UK Dyslexia Data",
  },
  {
    id: 24,
    citation:
      "Templeton A, Conerly T, Marcus J, et al. Scaling monosemanticity: extracting interpretable features from Claude 3 Sonnet. Anthropic Transformer Circuits Thread, May 2024.",
    url: "https://transformer-circuits.pub/2024/scaling-monosemanticity/",
    tag: "Interpretability",
  },
  {
    id: 25,
    citation:
      "Sun D, Gao W, Hu H, Zhou S. Why 90% of clinical drug development fails and how to improve it? Acta Pharm Sin B 2022.",
    url: "https://doi.org/10.1016/j.apsb.2022.02.002",
    tag: "Drug Attrition",
  },
  {
    id: 26,
    citation:
      "DiMasi JA, Grabowski HG, Hansen RW. Innovation in the pharmaceutical industry: new estimates of R&D costs. J Health Econ 2016; 47: 20–33.",
    url: "https://doi.org/10.1016/j.jhealeco.2016.01.012",
    tag: "R&D Cost",
  },
  {
    id: 27,
    citation:
      "US Food and Drug Administration & European Medicines Agency. Guiding Principles of Good AI Practice in Drug Development. Jan 2026.",
    url: "https://www.ema.europa.eu/en/guiding-principles-good-ai-practice-drug-development",
    tag: "FDA/EMA 2026",
  },
];

export const MARGINALIA_NOTES: Record<string, MarginaliaNote> = {
  "claim-1": {
    id: "claim-1",
    number: 1,
    shortTitle: "The Black-Box Double Standard",
    category: "philosophy",
    verdict: "Irrelevant Double Standard",
    excerpt:
      "even if no one, including computer engineers, knows how it works... just how LLMs achieve their outputs is poorly understood.",
    counterHeadline: "Medicine validates by empirical output, not internal transparency",
    counterPoints: [
      "We do not know the complete mechanism of action of lithium, paracetamol, or general anaesthetics—nor how a human brain turns clinical intuition into English sentences. Yet medicine trusts validated outputs, not mechanistic transparency.",
      "Engineers do understand transformer architecture, scaling laws, and training objectives, and mechanistic interpretability has extracted millions of human-interpretable features (up to 34 million sparse-autoencoder latents in Claude 3 Sonnet; Templeton et al. 2024)—even though full circuit-level understanding remains incomplete.",
      "Demanding full weight-level interpretability from a drafting tool while trusting a far more opaque human cortex is a textbook double standard.",
    ],
    steelmanHeadline: "Why opacity still matters in high-stakes settings",
    steelmanBody:
      "Unlike deterministic code, neural networks with hundreds of billions of parameters can fail unpredictably out-of-distribution—which genuinely justifies output verification and clinical guardrails, though not a prose-origin ban.",
    keyStat: {
      value: "34M",
      label: "Sparse-autoencoder conceptual features extracted from a production LLM (incomplete, but far from total ignorance)",
      source: "Templeton et al., Anthropic 2024",
    },
    refIds: [2, 24],
  },
  "claim-2": {
    id: "claim-2",
    number: 2,
    shortTitle: "Pure Semantics & Moving Goalposts",
    category: "philosophy",
    verdict: "Semantic Shell Game",
    excerpt:
      "AI is not intelligent; it is just fast and stupendously well informed... it has no understanding in a proper sense",
    counterHeadline: "You don't need Cartesian 'understanding' to render clear prose",
    counterPoints: [
      "Defining 'intelligence' and 'understanding in a proper sense' so that whatever machines achieve stops counting is the classic AI Effect—a semantic debate with little practical bearing on patients.",
      "Neither R, SPSS, a PCR thermal cycler, nor a spellchecker 'understands' science. We do not force GPs to compute Cox proportional hazards by hand to prove authentic understanding.",
      "What matters in scientific communication is functional fidelity: Is the claim accurate? Is the evidence reproducible? Is the prose clear to clinicians and patients?",
    ],
    steelmanHeadline: "Functional brittleness is real",
    steelmanBody:
      "Statistical pattern matching without embodied clinical experience can still miss subtle bedside context or produce fluent nonsense when fed flawed premises—which is why humans must own study design and final verification.",
    keyStat: {
      value: "+18%",
      label: "Blind-evaluated writing quality boost in 20–30 min professional tasks (n=453)",
      source: "Noy & Zhang, Science 2023",
    },
    refIds: [2, 8],
  },
  "claim-3": {
    id: "claim-3",
    number: 3,
    shortTitle: "Benchmarks, Field Reality & Verification",
    category: "evidence",
    verdict: "Workflow Conflation",
    excerpt:
      "LLMs themselves may make up data or references to please the user — to ‘hallucinate’. Bartlett compares LLMs to ‘a brilliant but profoundly unreliable intern...’",
    counterHeadline: "The intern analogy argues for supervision—and benchmarks ≠ unverified author behaviour",
    counterPoints: [
      "Nobody lets an unchecked intern publish autonomously. In medicine, juniors draft and seniors verify and sign. Bartlett’s intern analogy argues for verification workflows, not banning drafting assistance.",
      "Best-in-class grounded summarisation rates now sit around ~1–3% on Vectara’s HHEM leaderboard—though progress is not monotonic (some reasoning models regressed, e.g. DeepSeek-R1 at 14.3% vs V3 at 3.9%, and Vectara updated its dataset in 2025). In radiology, adding RAG to a local Llama 3.2-11B dropped hallucinations from 8% to 0/100 synthetic contrast-media vignettes (95% upper CI ~3%; Wada et al. 2025).",
      "Kalai et al. (2025, arXiv:2509.04664) show hallucinations persist largely because evaluations reward guessing over calibrated abstention ('I don't know'). Yet benchmarks do not equal deployed author behaviour: Topaz et al. (Lancet 2026) found fabricated citations surging >12-fold in the wild, coinciding with mass LLM adoption.",
      "The solution to unverified citations is deterministic verification at submission—not banning prose assistance. Notably, an internal BJGP audit of papers published since January 2025 using AI reference-checking found zero fabricated citations, showing such audits are feasible at scale.",
    ],
    steelmanHeadline: "Real-world citation contamination is genuinely rising",
    steelmanBody:
      "Topaz et al. (Lancet, May 2026) audited ~2.5 million biomedical papers and found fabricated references rose >12-fold from 4.0 to 56.9 per 10,000 papers, with affected papers reaching roughly 1 in 277 by early 2026 (up from 1 in 2,828 in 2023). Even a 2% claim-error rate across ~100 claims per paper means 2 errors if unchecked—so human and automated verification are non-negotiable.",
    keyStat: {
      value: "~1–3%",
      label: "Best-in-class grounded summarisation hallucination rate (non-monotonic; reasoning models regressed)",
      source: "Vectara HHEM Leaderboard (2025–2026)",
    },
    refIds: [1, 3, 4, 5, 6],
  },
  "claim-4": {
    id: "claim-4",
    number: 4,
    shortTitle: "What the Nature Survey Actually Showed",
    category: "evidence",
    verdict: "Selective Framing",
    excerpt:
      "According to a survey in Nature, there is an 8% self-reported use of AI in writing academic papers, about half of which is declared, and this use is rising rapidly.",
    counterHeadline: "Researchers are genuinely split—strongly backing AI editing, while >60% oppose AI-drafted peer review",
    counterPoints: [
      "Misselbrook cites Kwon’s May 2025 Nature survey (n > 5,000 researchers) to highlight undeclared use. The same survey also found ~90% of researchers consider AI editing acceptable (split on whether disclosure is required), 91% accept AI translation, and ~65% accept AI-assisted first drafts under certain conditions.",
      "To be equally candid, Nature’s own headline was 'researchers are split': over 60% of respondents opposed using AI to draft peer-review reports, reflecting real anxieties about accountability and confidentiality.",
      "Punitive prose bans and stigma across academia incentivize hiding tool use or paraphrasing around detectors; clear, non-punitive disclosure norms are far more likely to raise honest reporting than prohibition.",
    ],
    steelmanHeadline: "Undeclared automation erodes auditability",
    steelmanBody:
      "Knowing how a manuscript was produced genuinely helps editors and readers assess potential biases or workflow errors. Full transparency is the right norm—which makes non-punitive disclosure stronger than prose bans.",
    keyStat: {
      value: "90% / >60%",
      label: "Researchers accepting AI editing (~90%) vs. opposing AI-drafted peer review (>60%)",
      source: "Kwon, Nature 2025 (n > 5,000)",
    },
    refIds: [9],
  },
  "claim-5": {
    id: "claim-5",
    number: 5,
    shortTitle: "Medical Writers, Equity & Detector Limits",
    category: "policy",
    verdict: "False Equivalence",
    excerpt:
      "Firstly, I wouldn’t ask an assistant to write a paper for me and then have it published as my own. Or I wouldn’t have a brief and passing involvement with a paper and then claim joint authorship. This is academic misconduct.",
    counterHeadline: "Accountability attaches to the signatory—and medical journals already permit disclosed writers",
    counterPoints: [
      "Unlike political speechwriting, scholarly authorship carries strict truth-claim norms—and ICMJE accepts professional medical writers only when disclosed and accountable under Good Publication Practice, rules tightened after ghostwriting scandals (e.g. Vioxx, HRT). That raises a direct test: would the BJGP accept a manuscript drafted by an acknowledged human medical writer? If yes, what principled line excludes openly disclosed, human-verified AI drafting?",
      "Using an LLM to turn your own study design, clinical data, and statistical tables into clear prose is the opposite of gift authorship—and democratizes writing support for frontline teams without pharma budgets.",
      "As Lawson himself notes, LLMs may help 'voices who are unfamiliar and less confident'. In Amano et al. (PLOS Biol 2023; 908 environmental scientists), lower-proficiency non-native English speakers took up to 51% longer to write papers and faced up to 2.5× more language-related rejections. Similarly, ~10% of the UK population live with dyslexia (British Dyslexia Association), which can qualify as a disability under the UK Equality Act 2010.",
      "2023-era GPT detectors falsely flagged 61.2% of TOEFL essays as AI (Liang et al. 2023) and collapsed under paraphrasing (Perkins et al. 2024: 39.5% → 17.4%). Newer tools like Pangram report 0/91 false positives on Liang’s TOEFL set and outperformed older tools in Van Vlasselaer et al. (2026)—yet that 2026 study still warned algorithmic scores must never serve as standalone proof, and no independent audit has validated false-positive rates on edited or AI-translated non-native medical manuscripts.",
    ],
    steelmanHeadline: "Authorship must remain tied to real intellectual ownership",
    steelmanBody:
      "Slapping your name onto an unexamined, prompt-generated opinion piece with zero intellectual sweat really is misconduct. The fix is enforcing accountability and verifiable contribution, not banning disclosed drafting assistance.",
    keyStat: {
      value: "Up to 2.5×",
      label: "More language-related rejections for lower-proficiency non-native English researchers",
      source: "Amano et al., PLOS Biol 2023 (n=908)",
    },
    refIds: [1, 12, 13, 16, 17, 22, 23],
  },
  "claim-6": {
    id: "claim-6",
    number: 6,
    shortTitle: "Delacroix’s Goal Erosion & Cognitive Evidence",
    category: "evidence",
    verdict: "Right Worry, Wrong Target",
    excerpt:
      "an entire profession might gradually lose its capacity to question and redefine its goals, because AI systems embed assumptions about what those goals are.’ This has been termed ‘metacognitive laziness’.",
    counterHeadline: "Delacroix’s goal-erosion warning is serious—and a prose ban leaves it completely untouched",
    counterPoints: [
      "Sylvie Delacroix (Nature 2026)—not a preprint—carries Misselbrook’s strongest argument: even 'helpful' AI can quietly narrow how a profession debates its goals and values. And 'metacognitive laziness' has peer-reviewed educational support in Fan et al. (Br J Educ Technol 2025), alongside the smaller un-peer-reviewed Kosmyna et al. (2025) EEG preprint (n=54, n=18 crossover).",
      "Yet Noy & Zhang’s 453-person Science RCT (2023) on 20–30-minute professional writing tasks found generative AI cut time by 40%, raised blind-rated quality by 18%, and shifted effort toward ideation and editing—though candidly, 33% of treated participants submitted ChatGPT output unedited, confirming passive rubber-stamping is a real behavioural risk.",
      "Crucially, banning prose generation does NOT solve Delacroix’s goal erosion! Goal framing happens during literature discovery, clinical decision support, and brainstorming—all of which BJGP permits. Meanwhile, Lawson himself allows AI spell-checkers that 'offer editorial input', leaving an unpolicable continuum between permitted assistance and forbidden drafting. Defending professional reflexivity requires training adversarial appraisal and open contestation—not hand-typing boilerplate.",
    ],
    steelmanHeadline: "Goal erosion and passive offloading are genuinely documented risks",
    steelmanBody:
      "Both Delacroix (Nature 2026) and Fan et al. (BJET 2025)—and the 33% unedited-submission rate in Noy & Zhang—show that frictionless AI outputs can induce passive acceptance and narrow professional judgment. Medical education and editorial review must actively reward critical interrogation.",
    keyStat: {
      value: "−40% / 33%",
      label: "Writing time saved in Science RCT (n=453), alongside 33% submitting output unedited",
      source: "Noy & Zhang, Science 2023; Fan et al., BJET 2025",
    },
    refIds: [1, 7, 8, 20, 21],
  },
  "claim-7": {
    id: "claim-7",
    number: 7,
    shortTitle: "Thomas Nagel’s Bat in the Consulting Room",
    category: "philosophy",
    verdict: "Philosophical Red Herring",
    excerpt:
      "As Thomas Nagel puts it, ‘there is something that it is like’ to be a particular person. We cannot say that ‘there is something that it is like’ to be a desk. And we cannot say that ‘there is something that it is like’ to be an LLM.",
    counterHeadline: "Nobody claims an LLM has qualia—or needs them to format a Methods section",
    counterPoints: [
      "This attacks a position almost no scientist holds. Advocates of AI-assisted science do not think LLMs are conscious beings with subjective experience.",
      "Consciousness is a prerequisite for moral agency, fiduciary duty, and legal accountability (which is why humans must remain responsible authors). It is NOT a prerequisite for turning verified data into lucid prose.",
      "Microscopes, MRI scanners, statistical packages, and NLM’s neural MEDLINE indexer (MTIX, deployed April 2024 to index new citations) have zero qualia—yet modern medicine relies on them daily.",
    ],
    steelmanHeadline: "Human anthropomorphism can distort judgment",
    steelmanBody:
      "Pollak et al. (2026) rightly observe that fluent text triggers human social-cognition instincts. Remembering that LLMs are tools—not sentient colleagues—is healthy hygiene, and completely compatible with using them to write better.",
    keyStat: {
      value: "2022 / 2024",
      label: "All new MEDLINE citations auto-indexed since 2022 (MTIX neural model since April 2024)",
      source: "US National Library of Medicine",
    },
    refIds: [2],
  },
  "claim-8": {
    id: "claim-8",
    number: 8,
    shortTitle: "Tool Use Is Not Community Membership",
    category: "philosophy",
    verdict: "Category Conflation",
    excerpt:
      "LLMs are not members of our community of practice. They have no goals, other than to keep us engaged. They do not share our values because they have no values, only restraints on their outputs.",
    counterHeadline: "Communities of practice use tools—humans supply the values and goals",
    counterPoints: [
      "Using an LLM does not induct it into the Royal College of General Practitioners. Stethoscopes, electronic health records, and randomized trial registries have no 'values' either; the human medical community defines the clinical goals and judges the evidence.",
      "Claiming LLMs 'have no goals other than to keep us engaged' caricatures enterprise and scientific models as ad-driven social media bots, ignoring open-weight models and precision-tuned research pipelines.",
      "Working backwards from medicine’s values—trustworthy, timely, inclusive clinical evidence—argues for deploying safe, verified tools that reduce friction in writing up audits and the ~50% of completed trials that go unpublished, while acknowledging that slow translation (the oft-quoted, contested 17-year lag) has many upstream causes beyond writing.",
    ],
    steelmanHeadline: "Corporate incentives deserve scrutiny",
    steelmanBody:
      "Commercial models built by a few tech companies can exhibit sycophancy and Western data skews. That is an argument for open-weight models, transparency, and strong clinical governance—not a prose-origin restriction.",
    keyStat: {
      value: "~85%",
      label: "Estimated avoidable biomedical research waste (Chalmers & Glasziou 2009; ~50% of trials unpublished)",
      source: "Chalmers & Glasziou, Lancet 2009; Morris et al. 2011",
    },
    refIds: [10, 11],
  },
  "claim-9": {
    id: "claim-9",
    number: 9,
    shortTitle: "The Slop Fallacy & Genre Conflation",
    category: "policy",
    verdict: "Overgeneralization",
    excerpt:
      "Not to mention that, at least for the moment, LLM written text remains ‘AI generated slop’. We want to hear the authentic voices of our colleagues, not the voices of LLMs. No slop please — we are the BJGP.",
    counterHeadline: "Slop is a property of laziness, not keyboards—and AI critique rivalled elite human reviews in one study",
    counterPoints: [
      "Human-written slop plagued medical journals for decades (jargon-choked prose, salami-sliced studies, unreproducible claims). Meanwhile, human-directed AI output can outperform unassisted human prose in blind evaluations.",
      "Genre matters: an 'authentic personal voice' may suit a reflective essay, but patients do not care about the literary voice of a CONSORT trial’s Methods section—they care about accuracy, completeness, and clarity.",
      "Journals rightly reject plagiarised or fabricated papers even when individual claims are true, because authorship norms govern honesty and credit. Yet disclosed tool use under an author’s own direction is not copying someone else’s work; rejecting a verified argument solely because an LLM helped draft its sentences falls into a genetic fallacy and cuts against Nullius in verba.",
      "On peer review, the BJGP expects human-written reviews and reserves the right to return or strike reviews suspected of AI-generated text, though declared AI tool use is permitted. Yet an October 2026 Harvard working paper (King & Worthington) in a quantitative social-science pre-submission service (rapidPeer) found 3 blinded former editors preferred Claude Opus reviews in 26 of 30 paired judgments (87%), while an AI judge (GPT-5.5) scored all 134 paid human reviews across 124 manuscripts and found fewer manuscript-contradicted claims in AI reviews (5.5% vs. 15.9%).",
    ],
    steelmanHeadline: "Unedited one-prompt spam is a real headache for editors",
    steelmanBody:
      "Journals genuinely saw a 2026 wave of low-effort single-author opinion submissions—and >60% of researchers in Kwon (2025) oppose AI-drafted peer reviews. The remedy is raising the bar on empirical substance, verifiable data, and disclosed hybrid workflows—not dismissing all AI-assisted text as slop.",
    keyStat: {
      value: "26/30 (87%)",
      label: "Blinded former-editor preference for AI reviews in 10 paired social-science pre-submission reviews",
      source: "King & Worthington, Harvard IQSS Oct 2026 (working paper)",
    },
    refIds: [1, 8, 9, 15],
  },
  "claim-10": {
    id: "claim-10",
    number: 10,
    shortTitle: "Where Does ‘Assistant’ End?",
    category: "policy",
    verdict: "Unexplained Line",
    excerpt:
      "I used Google, Google Scholar, the RSM Library search facility and ChatGTP Plus/GTP-6 for background research. AI was not used for any drafting, structuring, or text generation.",
    counterHeadline: "AI already shapes discovery—drawing the moral wall solely at prose is an unexplained line",
    counterPoints: [
      "Misselbrook’s explicit rule is 'AI should be your assistant, not your colleague', so using ChatGPT for background research is consistent with his stated distinction—not a simple contradiction. Yet it creates a sharp, unexplained tension with his warning that LLMs 'should not co-determine our knowledge systems'.",
      "Letting an LLM decide which papers, framings, and counter-arguments enter your mind shapes your knowledge system at least as profoundly—and far more opaquely—than letting it help draft or polish a Methods section under your direct verification.",
      "Once a journal permits AI for background research, intellectual sounding boards, spell-checking ('editorial input'), and reference verification, drawing an absolute ethical boundary solely at sentence generation requires a far stronger principled justification than it has been given.",
    ],
    steelmanHeadline: "Transparent disclosure is genuinely admirable",
    steelmanBody:
      "Misselbrook models good practice by explicitly stating which tools he used and verifying his references directly. That exact model—radical transparency plus human verification—should be the core governance standard.",
    keyStat: {
      value: "8% / ~50%",
      label: "Self-reported AI use in paper writing, with roughly half disclosed",
      source: "Kwon, Nature 2025 (n > 5,000)",
    },
    refIds: [1, 2, 9],
  },
};

export const MISSELBROOK_EDITORIAL: EditorialParagraph[] = [
  {
    id: "p1",
    segments: [
      {
        type: "text",
        content:
          "Open AI released ChatGPT to the public in November 2022. Now, 4 years later, in 2026, ChatGPT is thought to handle 2.5 billion prompts per day. And, as they say, other products are available. AI (artificial intelligence) has come upon us suddenly, with plenty of warnings but few instruction manuals. It is hardly surprising that we are struggling with this speedy, well informed but maverick new arrival. There are several reasons why academic articles and papers should be written by humans, not large language models (LLMs). Some are obvious. Some are moral and go deeper.",
      },
    ],
  },
  {
    id: "p2",
    heading: "Large language models",
    segments: [
      {
        type: "text",
        content: "It is useful to understand what AI is, ",
      },
      {
        type: "highlight",
        noteId: "claim-1",
        content:
          "even if no one, including computer engineers, knows how it works.",
      },
      {
        type: "text",
        content:
          " AI is a generic term mainly used for LLMs developed within computer networks, generally hosted in large data centres. Immense amounts of data are fed in from sources such as newspapers, books, academic journals, magazines, and so on. An LLM will also have access to all the data on the internet and social media, the accuracy of which you can judge for yourself. An LLM is not programmed in the same sense as a usual software program, rather it starts with its incomprehensibly large data set and is instructed to calculate what words, concepts, and arguments commonly fit together. It self-develops rapidly. But it remains a calculating machine. It is trained to avoid certain outputs, such as racist, violent, or obscene responses, but, even for the tech companies themselves, just how LLMs achieve their outputs is poorly understood.",
      },
    ],
  },
  {
    id: "p3",
    segments: [
      {
        type: "highlight",
        noteId: "claim-2",
        content:
          "AI is not intelligent; it is just fast and stupendously well informed. It generates arguments and writes papers based on the patterns of words that it finds already within its database. It encompasses most of the (mostly English) language ever written and spoken but it has no understanding in a proper sense,",
      },
      {
        type: "text",
        content:
          " and it is variable in its ability to judge the meaning, the relevance, or the accuracy of its data. ",
      },
      {
        type: "highlight",
        noteId: "claim-3",
        content:
          "LLMs may reinforce false beliefs in humans and LLMs themselves may make up data or references to please the user — to ‘hallucinate’. Bartlett compares LLMs to ‘a brilliant but profoundly unreliable intern. [They] … possesses savant-like abilities in certain narrow domains. But you wouldn’t trust them with consequential decisions. You wouldn’t even trust them to send an email without checking it carefully.’",
      },
    ],
  },
  {
    id: "p4",
    segments: [
      {
        type: "text",
        content:
          "AI presents us with important questions, but right now our problem is practical. What are the proper and improper uses of AI? And this is the problem. ",
      },
      {
        type: "highlight",
        noteId: "claim-4",
        content:
          "According to a survey in Nature, there is an 8% self-reported use of AI in writing academic papers, about half of which is declared, and this use is rising rapidly.",
      },
    ],
  },
  {
    id: "p5",
    heading: "The problem with AI writing academic articles",
    segments: [
      {
        type: "text",
        content:
          "So why not accept our new unreliable intern as a potential author, so long as we review and tweak what it writes? Why the new BJGP policy? Are we just behind the times? ",
      },
      {
        type: "highlight",
        noteId: "claim-5",
        content:
          "Firstly, I wouldn’t ask an assistant to write a paper for me and then have it published as my own. Or I wouldn’t have a brief and passing involvement with a paper and then claim joint authorship. This is academic misconduct.",
      },
    ],
  },
  {
    id: "p6",
    segments: [
      {
        type: "text",
        content:
          "But why shouldn’t I publish a paper by ‘Misselbrook D and ChatGPT’? Sylvie Delacroix, professor at the Centre for Data Futures at King’s College London, argues that ",
      },
      {
        type: "highlight",
        noteId: "claim-6",
        content:
          "‘an entire profession might gradually lose its capacity to question and redefine its goals, because AI systems embed assumptions about what those goals are.’ This has been termed ‘metacognitive laziness’.",
      },
    ],
  },
  {
    id: "p7",
    segments: [
      {
        type: "text",
        content:
          "But this leads us to the more fundamental problem. We anthropomorphise AI. Our brains are hardwired to recognise patterns – to ‘see as…’. And especially to see persons. I confess that I automatically start my requests to ChatGPT or Claude with ‘Please search for X’ and I typically end the thread with ‘Great – thanks’. As Pollack et al. put it, LLMs are ‘capable of inducing a potent sense of connection with a human-like entity, even when the user knows their interlocutor is artificial’. We see persons even when they are not there. And that is a fundamental mistake.",
      },
    ],
  },
  {
    id: "p8",
    segments: [
      {
        type: "text",
        content:
          "Human persons possess human consciousness. Its nature is disputed, but each of us is self-aware, experiencing our consciousness directly. We are not just objects within the world but subjects; observers of ourselves-within-the-world. We share this type of consciousness with our colleagues and our patients. This makes us a certain type of being. ",
      },
      {
        type: "highlight",
        noteId: "claim-7",
        content:
          "As Thomas Nagel puts it, ‘there is something that it is like’ to be a particular person. We cannot say that ‘there is something that it is like’ to be a desk. And we cannot say that ‘there is something that it is like’ to be an LLM.",
      },
    ],
  },
  {
    id: "p9",
    segments: [
      {
        type: "text",
        content:
          "There is something particular in being human. We do not just possess data, we also possess worldviews and goals. And as doctors we form ‘communities of practice’ with our colleagues as we ‘share a concern or a passion for something they do and learn how to do it better as [we] interact’. Communities of practice construct knowledge within ‘collaborative circles’ in the same way as any knowledge-creating group, be they scientists, artists, or politicians. Medicine is a collective pursuit moulded jointly by science, our human values, and by social forces. Together they determine the paths that medicine will take and the knowledge that will be constructed. Hence the problem of alignment — it is naïve to expect LLMs to reliably share our values and goals.",
      },
    ],
  },
  {
    id: "p10",
    heading: "AI should be your assistant, not your colleague",
    segments: [
      {
        type: "highlight",
        noteId: "claim-8",
        content:
          "LLMs are not members of our community of practice. They have no goals, other than to keep us engaged. They do not share our values because they have no values, only restraints on their outputs.",
      },
    ],
  },
  {
    id: "p11",
    segments: [
      {
        type: "text",
        content:
          "LLMs should not co-determine our knowledge systems with us. They should not become members of our knowledge-creating collaborative circles. Yes, they are brilliant assistants. But if we let them make the arguments and do the writing then suddenly our community becomes cognitively shallow, devoid of authentic goals and value free. Their level of use should be declared. ",
      },
      {
        type: "highlight",
        noteId: "claim-9",
        content:
          "Not to mention that, at least for the moment, LLM written text remains ‘AI generated slop’. We want to hear the authentic voices of our colleagues, not the voices of LLMs. No slop please — we are the BJGP.",
      },
    ],
  },
  {
    id: "p12",
    heading: "Acknowledgements (original editorial)",
    isAcknowledgements: true,
    segments: [
      {
        type: "highlight",
        noteId: "claim-10",
        content:
          "I used Google, Google Scholar, the RSM Library search facility and ChatGTP Plus/GTP-6 for background research. AI was not used for any drafting, structuring, or text generation.",
      },
      {
        type: "text",
        content:
          " I checked all references for validity directly or via Google Scholar.",
      },
    ],
  },
];

export const OBJECTIVE_MODES = {
  legacy: {
    label: "Integrity via Provenance Rules",
    tagline:
      "When the primary strategy for protecting trust, human voice, and editorial volume is requiring human-written prose:",
    badge: "Provenance Frame",
    implications: [
      {
        dimension: "Prose & Authorship",
        outcome:
          "Require authors to write their own prose (while permitting AI as a sounding board, spell-checker, and reference-checker), using detectors alongside editorial judgement.",
      },
      {
        dimension: "Peer Review",
        outcome:
          "Expect human-written reviews and reserve the right to return or strike reviews suspected of AI-generated text, while permitting declared AI tool use.",
      },
      {
        dimension: "Global Equity",
        outcome:
          "Acknowledge AI could aid less confident writers, yet maintain a prose-origin rule that still leaves non-native and dyslexic clinicians carrying heavier drafting friction.",
      },
      {
        dimension: "Knowledge Format",
        outcome:
          "Preserve the traditional narrative journal article as the primary record of scholarly voice and clinical debate.",
      },
    ],
  },
  patients: {
    label: "Maximize Patient Health & Scientific Flourishing",
    tagline:
      "When you work backwards from the North Star of medicine—faster, verifiable, more inclusive clinical science:",
    badge: "Verification-First Frame",
    implications: [
      {
        dimension: "Prose & Authorship",
        outcome:
          "Judge verifiable truth, open data, transparent disclosure, and named human accountability—applying the same standard as acknowledged medical writers.",
      },
      {
        dimension: "Peer Review",
        outcome:
          "Combine disclosed AI developmental critique and deterministic citation auditing with human editorial judgment on novelty and clinical meaning.",
      },
      {
        dimension: "Global Equity",
        outcome:
          "Reduce Anglophone and disability writing barriers so busy GPs and global researchers publish more audits and negative results currently left in desk drawers.",
      },
      {
        dimension: "Knowledge Format",
        outcome:
          "Transition toward open, machine-verifiable living evidence rendered on demand for clinicians and patients in every language.",
      },
    ],
  },
};

export const COUNTER_EDITORIAL_SECTIONS = [
  {
    heading: null,
    paragraphs: [
      "This article was conceived, directed, challenged, and verified by a human, with its prose drafted iteratively alongside Gemini 4 Neon. Under the BJGP’s new principle that authors ‘should write their own prose’, this declared, AI-drafted piece would be declined, however well verified. That single fact exposes the flaw at the heart of David Misselbrook’s defence of the policy.",
      "Before deciding whether large language models (LLMs) should help write medical papers, we must answer a prior question: what is the goal? Both the BJGP—a non-profit RCGP journal publishing these editorials open access under CC BY—and its critics want trustworthy medicine that serves patients. The real disagreement is about means: whether trust is best protected by policing who typed the prose, or by verifying data, citations, and human accountability while removing friction that slows good science.",
    ],
  },
  {
    heading: "Benchmarks, field reality, and verification",
    paragraphs: [
      "One plank of Misselbrook’s case portrays LLMs as opaque calculating machines that ‘hallucinate’ like an unreliable intern you would not trust to send an email unchecked. The real-world risk is undeniable: a 2026 Lancet audit of ~2.5 million biomedical papers found fabricated references jumped more than twelve-fold from 4.0 to 56.9 per 10,000 papers between 2023 and early 2026, with affected papers reaching roughly 1 in 277 (up from 1 in 2,828 in 2023).",
      "Yet the intern analogy undercuts prohibition. In medicine, we do not ban junior colleagues from drafting notes because they require supervision; we verify their work and sign our names. Meanwhile, grounded workflow capability and unverified author behaviour are two different things. On Vectara’s HHEM leaderboard, best-in-class grounded summarisation rates now sit around ~1–3% (though progress is not monotonic: some reasoning models such as DeepSeek-R1 regressed to 14.3% vs. V3’s 3.9%, and Vectara updated its benchmark dataset in 2025). In radiology, adding RAG to a local LLM (Llama 3.2-11B) reduced hallucinations from 8% to 0/100 synthetic contrast-media vignettes (95% upper CI ~3%). And Kalai et al. (2025) showed hallucinations persist largely because evaluations reward guessing over calibrated abstention (‘I don’t know’).",
      "Even a 1–3% claim-error rate is unacceptable if unchecked across a 100-claim paper—which is why Topaz’s field data rose while grounded benchmarks improved. The fix is deterministic reference verification and human audit, not banning prose drafting. Notably, an internal BJGP audit of papers published since January 2025 using AI reference-checking found zero fabricated citations—showing such audits are feasible at scale. Banning AI-assisted drafting because unchecked chatbots fabricate citations treats an unverified workflow as if it were the only workflow.",
    ],
  },
  {
    heading: "Medical writers, goal erosion, and where the line falls",
    paragraphs: [
      "Much of Misselbrook’s philosophical objection rests on semantics and a strawman. Debating whether an LLM possesses ‘understanding in a proper sense’ or Thomas Nagel’s subjective consciousness—whether ‘there is something that it is like’ to be an LLM—answers a question nobody asked. Neither R, nor a microscope, nor the National Library of Medicine’s neural network indexer (MTIX, which has auto-indexed new MEDLINE citations since April 2024) has qualia. Consciousness is required for moral agency, not for rendering structured data into clear prose.",
      "Nor is disclosed drafting assistance akin to academic misconduct. Unlike political speechwriting, scholarly authorship carries strict truth-claim norms—and ICMJE guidelines accept professional medical writers only when disclosed and accountable under Good Publication Practice, rules tightened after ghostwriting scandals (such as Vioxx and hormone replacement therapy). That poses a clean test: would the BJGP accept a manuscript drafted by an acknowledged human medical writer? If yes, what principled line excludes openly disclosed, human-verified AI drafting?",
      "Misselbrook’s deepest argument comes from Sylvie Delacroix (Nature 2026): that even ‘helpful’ AI can gradually erode a profession’s capacity to question and redefine its own goals—a concern reinforced by peer-reviewed educational evidence on ‘metacognitive laziness’ (Fan et al., 2025) alongside the smaller un-peer-reviewed EEG preprint he cites (Kosmyna et al., 2025; n=54, n=18 crossover). Even in Noy & Zhang’s 453-person Science trial on short professional writing tasks—which cut time by 40% and raised blind-rated quality by 18%—33% of treated participants submitted ChatGPT’s output unedited. Yet banning prose generation leaves Delacroix’s goal erosion untouched: goal framing happens during background research, sounding-board ideation, and clinical tooling—all permitted by the BJGP. Likewise, Lawson allows AI spell-checkers that ‘offer editorial input’, creating an unpolicable continuum from grammar polish to drafting. Even in the Nature survey Misselbrook cites, researchers were split: ~90% accepted AI editing and ~65% accepted AI first drafts under conditions, while >60% opposed AI-drafted peer review.",
    ],
  },
  {
    heading: "The invisible costs of friction and exclusion",
    paragraphs: [
      "Medical ethics often focuses on visible errors of commission while underweighting silent opportunity costs. PubMed exceeds 40 million citations and grows by over a million papers annually. Even while the oft-quoted 17-year bench-to-bedside lag is methodologically contested (Morris et al., 2011) and driven largely by trials, regulation, and implementation rather than typing, roughly 85% of biomedical research investment is estimated to be avoidably wasted—including ~50% of completed studies that go unpublished or inadequately reported. Frontline GPs and clinical teams still leave local audits and negative results in desk drawers because turning data into journal-ready English takes weeks of unpaid evenings.",
      "Worse, policing prose origin carries real equity costs. As Lawson himself notes, LLMs may help ‘voices who are unfamiliar and less confident’. In a survey of 908 environmental scientists (Amano et al., 2023), lower-proficiency non-native English speakers took up to 51% longer to write papers and suffered up to 2.5 times more language-related rejections, while ~10% of the UK population live with dyslexia (British Dyslexia Association), which can qualify as a disability under the Equality Act 2010. While newer detectors like Pangram outperform 2023-era tools (which falsely flagged 61.2% of TOEFL essays in Liang et al. 2023 and collapsed from 39.5% to 17.4% under paraphrasing in Perkins et al. 2024)—reporting 0/91 TOEFL false positives and leading a 2026 independent audit (Van Vlasselaer et al.)—that audit still cautioned against treating detector scores as standalone proof, and no independent study has validated false-positive rates on edited or AI-translated non-native medical prose. Meanwhile, ambient AI scribes in an uncontrolled 30-day pre/post QI survey (Olson et al., 2025; n=263 completers) coincided with lower self-reported burnout (51.9% to 38.8%), illustrating how documentation tools can free clinician capacity—even though scribing differs from scholarly writing.",
    ],
  },
  {
    heading: "Humans’ true role — and the future of journals",
    paragraphs: [
      "Rejecting prose-origin rules does not mean ignoring genuine risks. Submission spam, epistemic homogenization across a handful of commercial models, and late-stage biological complexity (where 40–50% of clinical drug candidates fail for lack of efficacy; Sun et al., 2022) all demand rigorous governance—not blind hype. On peer review, the BJGP expects human-written reviews and reserves the right to return or strike reviews suspected of AI-generated text, though declared AI tool use is permitted. Yet an October 2026 Harvard working paper (King & Worthington) in a quantitative social-science pre-submission service (rapidPeer) found 3 blinded former journal editors preferred Claude Opus reviews in 26 of 30 paired judgments (87%), while an AI judge (GPT-5.5) scored all 134 paid human reviews across 124 manuscripts and found fewer manuscript-contradicted claims in AI reviews (5.5% versus 15.9%). While pre-submission developmental critique differs from clinical journal gatekeeping, discouraging AI-assisted review risks forfeiting a genuine quality aid. The answer is judging verifiable outputs (open data, preregistration, reproducible code, automated citation audits, and transparent disclosure), not policing keyboard purity.",
      "Humans retain an irreplaceable role in science, just not where Misselbrook looks for it. Our unique contribution is not laboriously typing IMRaD boilerplate. It is moral and fiduciary accountability; noticing clinical anomalies in consultation rooms; choosing which human suffering matters; weighing messy value trade-offs; designing experiments; and applying adversarial scepticism to every machine output.",
      "Finally, defending hand-typed prose defends a 17th-century container. While the BJGP itself is a non-profit RCGP journal publishing open-access CC BY editorials, the broader commercial publishing ecosystem still has publicly funded scientists doing research and peer review for free while major publishers charge up to $10,400–$12,850 in Gold OA fees at 35–38% operating margins to lock knowledge inside static PDFs. Even non-profit journals sit inside that narrative bottleneck. Scientific publishing should evolve toward open, structured, machine-verifiable living evidence—rendered on demand into clear summaries for clinicians and patients in every language.",
      "Slowing down scientific communication to protect an artisanal feeling of human authorship is not the ethically cautious choice; it carries real opportunity costs—slower write-up of clinical audits, negative results, and global voices—that the policy does not weigh. We want verified truth, accountable clinicians, and every safe tool that accelerates better health. No gatekeeping please — patients are waiting.",
    ],
  },
];

export const ADDITIONAL_ARGUMENTS = [
  {
    id: "detectors",
    tag: "Enforcement Paradox",
    title: "Detector limits, evasion asymmetry & unvalidated NNES edits",
    summary:
      "2023-era audits (Weber-Wulff et al. 2023, 14 tools; Perkins et al. 2024: 39.5% → 17.4% under paraphrasing; Liang et al. 2023: 61.2% TOEFL FPR) exposed severe fragility. Newer detectors like Pangram report far lower clean-text FPR (0.0041–0.02%; 0/91 on TOEFL) and led Van Vlasselaer et al. (2026)—yet that 2026 study still warned algorithmic scores must never serve as standalone proof. Even with Lawson’s GDPR/no-training assurance, no independent audit has validated false-positive rates on edited or AI-translated non-native medical prose, and determined bad actors can still iterate past detectors.",
    refs: [1, 13, 16, 17, 22],
  },
  {
    id: "disability",
    tag: "Disability Justice",
    title: "Accessibility for dyslexic, neurodivergent, and disabled clinicians",
    summary:
      "Beyond non-native English speakers, an estimated ~10% of the UK population live with dyslexia (British Dyslexia Association), which can qualify as a disability under the UK Equality Act 2010, alongside ADHD and visual or motor impairments. Treating unassisted literary fluency as the entrance exam to medical publishing quietly shuts out frontline clinicians whose diagnostic insight far exceeds their copy-editing speed.",
    refs: [23],
  },
  {
    id: "genetic-fallacy",
    tag: "Philosophy of Science",
    title: "Distinguishing plagiarism from disclosed tool use",
    summary:
      "Journals rightly reject plagiarised or fabricated papers even when individual statements are true, because authorship norms govern honesty and intellectual credit—not just factual truth. But disclosed tool use under an author’s own direction is not copying someone else’s work. Once accountability and data provenance are transparent, rejecting a verified argument solely because an LLM helped shape its prose falls into a genetic fallacy and runs counter to Nullius in verba.",
    refs: [2],
  },
  {
    id: "reporting-rigour",
    tag: "Clinical Quality",
    title: "Enforcing CONSORT, STROBE & PRISMA reporting completeness",
    summary:
      "Roughly half of published human-written clinical studies omit essential methodological details—blinding, attrition, exact confidence intervals, or adverse events (Chalmers & Glasziou 2009). Structured AI drafting checklists can raise baseline reporting rigour and automatically generate accessible plain-English patient summaries for every study.",
    refs: [11],
  },
  {
    id: "dictation",
    tag: "Line-Drawing Problem",
    title: "The unpolicable continuum from spell-check to drafting",
    summary:
      "Lawson explicitly permits AI as an intellectual sounding board and notes that modern AI spell-checkers ‘offer editorial input’. That creates a continuous spectrum from spell-check → grammar polish → non-native translation → paragraph restructuring → first draft. Where exactly does permitted editorial input end and forbidden AI prose begin—and can any detector reliably police that boundary?",
    refs: [1, 2],
  },
  {
    id: "synthesis",
    tag: "Cross-Specialty Discovery",
    title: "Unlocking ‘undiscovered public knowledge’ across silos",
    summary:
      "Major clinical breakthroughs increasingly sit between specialties—immunology, cardiology, psychiatry, and primary care in multimorbidity. No human GP has hours in a lifetime to read 100,000 cross-disciplinary papers. AI is not merely a typist; it is a practical instrument for bridging Don Swanson’s ‘undiscovered public knowledge’.",
    refs: [10, 19],
  },
];

export const RISK_NUANCES = [
  {
    risk: "Delacroix’s Goal Erosion & Metacognitive Laziness",
    reality:
      "Delacroix (Nature 2026) warns that helpful AI can gradually narrow how a profession questions its own goals, while Fan et al. (BJET 2025) document ‘metacognitive laziness’ and Noy & Zhang (2023) saw 33% submit AI output unedited.",
    whyBanFails:
      "Goal framing happens during literature search, clinical decision support, and brainstorming—all permitted by BJGP. Banning prose generation leaves the core mechanism untouched.",
    realFix:
      "Train clinicians in adversarial appraisal, mandate active human verification of claims, and sustain diverse models and open professional debate.",
  },
  {
    risk: "Genre Split — When Writing Really Is Thinking",
    reality:
      "A genuine concession to Misselbrook: in empirical research (RCTs, audits, cohorts), truth lives in the protocol, data, and analysis—prose is a transport layer. In personal narrative medicine or philosophical essays, wrestling with sentences can genuinely be where the thinking happens.",
    whyBanFails:
      "Imposing one prose-origin rule across both CONSORT trial reports and reflective essays confuses creative expression with scientific reporting.",
    realFix:
      "Differentiate policy by genre: allow transparent AI drafting for empirical reporting while optionally reserving personal-essay columns for unassisted human voice.",
  },
  {
    risk: "Recursive Model Collapse & Corpus Pollution (Nature 2024)",
    reality:
      "Shumailov et al. (Nature 2024) showed, under recursive training without fresh human data, that tail-distribution information decays (‘model collapse’), risking subtle blind spots on rare clinical presentations.",
    whyBanFails:
      "Restricting AI-assisted prose in a handful of journals will not stop synthetic text across the open web, and doesn’t preserve primary empirical observations.",
    realFix:
      "Mandate open raw human datasets, preregistered protocols, and cryptographic provenance metadata so future models train on primary reality—not derivative prose.",
  },
  {
    risk: "The Writing / Reading Asymmetry (Volume Flood)",
    reality:
      "Lowering the cost of drafting without upgrading curation risks drowning busy clinicians in passable-but-redundant papers.",
    whyBanFails:
      "Trying to solve information overload by keeping writing artificially painful penalises good clinicians alongside spammers.",
    realFix:
      "Upgrade journals from prose bottlenecks into structured, continuously synthesized living evidence layers and AI-assisted triage.",
  },
  {
    risk: "Hallucinated Citations & Subtle Drift",
    reality:
      "Topaz et al. (Lancet 2026) documented fabricated references rising >12× from 4.0 to 56.9 per 10,000 papers, with ~1 in 277 biomedical papers affected by early 2026.",
    whyBanFails:
      "Human citation errors predate AI, and determined actors can evade detectors via paraphrasing (Perkins 2024).",
    realFix:
      "Deterministic DOI/reference verification at submission (which BJGP’s post-Jan 2025 audit shows is feasible at scale) + RAG grounding and calibrated abstention (Kalai et al. 2025).",
  },
  {
    risk: "Submission Floods & Paper Mills",
    reality:
      "Near-zero drafting friction enables bad actors to spam single-author opinion pieces and fabricated manuscripts.",
    whyBanFails:
      "Policing prose origin fails to separate rigorous, data-backed studies drafted with AI from low-effort junk.",
    realFix:
      "Require preregistration, open raw data/code, verifiable author provenance, and AI-assisted initial triage.",
  },
  {
    risk: "Epistemic Homogenization",
    reality:
      "Funneling global research through 3–4 Western commercial LLMs could smooth away heterodox ideas and regional perspectives.",
    whyBanFails:
      "An English prose-origin rule excludes non-native researchers far more severely than AI homogenizes them.",
    realFix:
      "Support diverse open-weight models, multilingual publishing, and editorial evaluation of conceptual novelty.",
  },
  {
    risk: "Late-Stage Biological Reality",
    reality:
      "AI has not repealed human biology: 40–50% of clinical drug candidates still fail for lack of efficacy (Sun et al., Acta Pharm Sin B 2022), with capitalized R&D costs estimated at ~$2.6B per approved drug including failures (DiMasi et al., J Health Econ 2016).",
    whyBanFails:
      "Hype and prose restrictions are mirror errors; slowing scientific reporting does nothing to solve biological attrition.",
    realFix:
      "Pair upstream AI speed with rigorous empirical clinical validation (FDA/EMA Guiding Principles of Good AI Practice in Drug Development, Jan 2026).",
  },
];

export const HUMAN_ROLES = [
  {
    title: "Moral & Fiduciary Accountability",
    detail:
      "Being the named human signatory who stands behind the data, answers to peers and regulators, and looks the patient in the eye.",
  },
  {
    title: "Choosing Which Suffering Matters",
    detail:
      "Framing clinical priorities and weighing messy human trade-offs—length vs. quality of life, dignity, equity, and acceptable risk.",
  },
  {
    title: "Bedside Contact & Anomaly Detection",
    detail:
      "Touching physical reality in consulting rooms and wet labs—spotting the patient story or edge case that breaks every prior dataset.",
  },
  {
    title: "Experimental Design & Adversarial Scepticism",
    detail:
      "Designing clean causal tests, interrogating statistical assumptions, and ruthlessly auditing every machine-generated claim.",
  },
];

export const AI_ROLES = [
  {
    title: "Searching and Summarising Literature at Scale",
    detail:
      "Scanning cross-disciplinary literature, spotting contradictions, and helping keep living evidence current beyond human reading speed.",
  },
  {
    title: "Rescuing the Unpublished 50%",
    detail:
      "Turning busy clinicians’ structured audit notes, negative trials, and tables into clear, CONSORT/STROBE-compliant manuscripts.",
  },
  {
    title: "Deterministic Verification & Developmental Critique",
    detail:
      "Auditing every citation, checking statistical consistency, and providing developmental peer critique (5.5% vs. 15.9% manuscript-contradicted claims in one Harvard working paper).",
  },
  {
    title: "Universal Translation & Accessibility",
    detail:
      "Reducing the Anglophone writing burden and rendering verified evidence into plain language for patients across languages.",
  },
];

export const PUBLISHING_COMPARISON = [
  {
    dimension: "Economic Model",
    legacy:
      "While non-profit journals like BJGP publish CC BY editorials, across commercial publishing publicly funded scientists research, write, and review for free while major publishers charge up to $10,400–$12,850 Gold OA fees at 35–38% operating margins.",
    future:
      "Open, publicly funded or low-cost diamond infrastructure where computation and verification cost pennies per paper.",
  },
  {
    dimension: "Unit of Knowledge",
    legacy:
      "A 1665-era static 3,000-word narrative PDF—forcing systematic reviewers to spend thousands of hours extracting numbers back out.",
    future:
      "Structured, machine-readable research objects: preregistered protocols, open datasets, executable notebooks, and living evidence graphs.",
  },
  {
    dimension: "Quality Assurance",
    legacy:
      "Two unpaid, overworked volunteers spending months checking prose—and even in a pre-submission study of paid social-science experts (King & Worthington 2026), 15.9% of checked claims contradicted the manuscript.",
    future:
      "Continuous post-publication review: instant AI statistical, citation, and methodological audits paired with human judgment on clinical meaning.",
  },
  {
    dimension: "Language & Reach",
    legacy:
      "Idiomatic British/American English gatekeeping under which lower-proficiency non-native scientists report up to 2.5× more language rejections and patients remain locked out of medical findings.",
    future:
      "Publish verified structured findings once; render accurate, calibrated summaries on demand for specialists, GPs, and patients in any language.",
  },
];
