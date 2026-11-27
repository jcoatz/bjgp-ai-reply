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
      "Vectara. Hallucination Evaluation Model (HHEM) Leaderboard, 2023–2026. Grounded summarization faithfulness tracking.",
    url: "https://github.com/vectara/hallucination-leaderboard",
    tag: "Hallucination Trend",
  },
  {
    id: 5,
    citation:
      "Wada A, Tanaka Y, Nishizawa M, et al. Retrieval-augmented generation elevates local LLM quality in radiology contrast media consultation. npj Digit Med 2025.",
    url: "https://doi.org/10.1038/s41746-025-01802-z",
    tag: "Clinical RAG",
  },
  {
    id: 6,
    citation:
      "AI Policy Perspectives. Hallucinations, factuality, and calibrated abstention in frontier AI evaluations, 2025–2026.",
    url: "https://aipolicyperspectives.com",
    tag: "AI Policy",
  },
  {
    id: 7,
    citation:
      "Kosmyna N, Hauptmann E, Tong Yuan Y, et al. Your brain on ChatGPT: accumulation of cognitive debt when using an AI assistant for essay writing task. arXiv Preprint 2025 (un-peer-reviewed; n=54, n=18 crossover).",
    url: "https://arxiv.org/abs/2506.08872",
    tag: "Preprint Critique",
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
    tag: "Detector Bias",
  },
  {
    id: 14,
    citation:
      "Olson KD, Meeker D, Troup M, et al. Use of ambient AI scribes to reduce administrative burden and professional burnout. JAMA Netw Open 2025; 8(10): e2534976.",
    url: "https://doi.org/10.1001/jamanetworkopen.2025.34976",
    tag: "Clinical Burnout",
  },
  {
    id: 15,
    citation:
      "King G, Worthington S. AI article reviews dominate human peer reviews at their best: evidence and policy choices. Harvard University IQSS Working Paper, Oct 2026.",
    url: "https://gking.harvard.edu",
    tag: "Harvard Peer Review",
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
      "Engineers do understand transformer architecture, scaling laws, and training objectives, and mechanistic interpretability has mapped millions of internal conceptual features.",
      "Demanding full weight-level interpretability from a drafting tool while trusting an infinitely more opaque human cortex is a textbook double standard.",
    ],
    steelmanHeadline: "Why opacity still matters in high-stakes settings",
    steelmanBody:
      "Unlike deterministic code, neural networks with hundreds of billions of parameters can fail unpredictably out-of-distribution—which genuinely justifies output verification and clinical guardrails, though not a blanket prose ban.",
    keyStat: {
      value: "0%",
      label: "Clinicians who can trace synaptic firing behind a paragraph they wrote",
      source: "Epistemic Parity Principle",
    },
    refIds: [2],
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
      "Defining 'intelligence' and 'understanding in a proper sense' so that whatever machines achieve stops counting is the classic AI Effect—a semantic game with zero practical relevance to patients.",
      "Neither R, SPSS, a PCR thermal cycler, nor a spellchecker 'understands' science. We do not force GPs to compute Cox proportional hazards by hand to prove authentic understanding.",
      "What matters in scientific communication is functional fidelity: Is the claim accurate? Is the evidence reproducible? Is the prose clear to clinicians and patients?",
    ],
    steelmanHeadline: "Functional brittleness is real",
    steelmanBody:
      "Statistical pattern matching without embodied clinical experience can still miss subtle bedside context or produce fluent nonsense when fed flawed premises—which is why humans must own study design and final verification.",
    keyStat: {
      value: "+18%",
      label: "Blind-evaluated writing quality boost in Science RCT (n=453)",
      source: "Noy & Zhang, Science 2023",
    },
    refIds: [2, 8],
  },
  "claim-3": {
    id: "claim-3",
    number: 3,
    shortTitle: "Fighting the Last War on Hallucinations",
    category: "evidence",
    verdict: "Static Snapshot Fallacy",
    excerpt:
      "LLMs themselves may make up data or references to please the user — to ‘hallucinate’. Bartlett compares LLMs to ‘a brilliant but profoundly unreliable intern...’",
    counterHeadline: "The intern analogy proves we need verification—and error rates are plummeting",
    counterPoints: [
      "Nobody lets an unchecked intern publish autonomously. In medicine, you let juniors draft, then the senior verifies and signs. The analogy argues for supervision, not prohibition.",
      "Grounded RAG hallucination rates on the Vectara leaderboard fell from 10–20% in late 2023 to 1.8–4.5% by late 2026. Tool-grounded SimpleQA accuracy exceeds 93%, and clinical RAG achieved 0% hallucination across 100 complex radiology cases (Wada et al., npj Digit Med 2025).",
      "Policy evaluations (AI Policy Perspectives, 2025–2026) highlight rapid gains from calibrated abstention ('I don't know' training) and runtime verification. Even BJGP itself now uses AI to verify every reference list—and found zero fabricated citations in its own archive.",
      "On a ~12–18 month error-halving trajectory paired with deterministic DOI verification, reliability is converging toward 99.9%+. Banning AI drafting for 2023 flaws is fighting the last war.",
    ],
    steelmanHeadline: "Citation contamination is genuinely rising in the wild",
    steelmanBody:
      "Topaz et al. (Lancet, May 2026) audited 2.5 million biomedical papers and found fabricated references jumped >12-fold from 4.0 to 56.9 per 10,000 papers (1 in 277 papers). Automated submission reference-checks are essential.",
    keyStat: {
      value: "15% → 1.8%",
      label: "Drop in grounded RAG hallucination rates (2023 → late 2026)",
      source: "Vectara HHEM & Wada et al. 2025",
    },
    refIds: [1, 3, 4, 5, 6],
  },
  "claim-4": {
    id: "claim-4",
    number: 4,
    shortTitle: "What the Nature Survey Actually Showed",
    category: "evidence",
    verdict: "Cherry-Picked Framing",
    excerpt:
      "According to a survey in Nature, there is an 8% self-reported use of AI in writing academic papers, about half of which is declared, and this use is rising rapidly.",
    counterHeadline: "90% of researchers endorse disclosed AI editing—and bans destroy transparency",
    counterPoints: [
      "Misselbrook cites Kwon's May 2025 Nature survey (n > 5,000 researchers) to sound an alarm, while omitting its headline finding: 90% of researchers consider AI editing appropriate (with or without disclosure), 91% accept AI translation, and 65% accept AI-drafted first drafts.",
      "Why is roughly half of current AI use undeclared? Because punitive bans and stigma—exactly like BJGP's new AI-detector policing—incentivize hiding tool use or running prose through paraphrasers.",
      "Clear, non-punitive disclosure norms create transparency; prohibition drives honest scientists underground.",
    ],
    steelmanHeadline: "Undeclared automation erodes auditability",
    steelmanBody:
      "Knowing how a manuscript was produced genuinely helps editors and readers assess potential biases or workflow errors. Full transparency is the right norm—which makes punitive bans counterproductive.",
    keyStat: {
      value: "90% / 65%",
      label: "Scientists endorsing AI editing / AI first drafts in Nature survey",
      source: "Kwon, Nature 2025 (n > 5,000)",
    },
    refIds: [9],
  },
  "claim-5": {
    id: "claim-5",
    number: 5,
    shortTitle: "Speechwriters, Medical Writers & Equity",
    category: "policy",
    verdict: "False Equivalence",
    excerpt:
      "Firstly, I wouldn’t ask an assistant to write a paper for me and then have it published as my own. Or I wouldn’t have a brief and passing involvement with a paper and then claim joint authorship. This is academic misconduct.",
    counterHeadline: "Accountability attaches to the signatory—not who pressed the keys",
    counterPoints: [
      "Prime Ministers have speechwriters, judges have clerks, and clinical trialists across The Lancet, NEJM, and BMJ routinely use acknowledged professional medical writers under ICMJE rules. Nobody calls it fraud because the human signatory takes full accountability for every word.",
      "Using an LLM to turn your own study design, clinical data, and statistical tables into clear prose is the opposite of gift authorship—and democratizes medical writing for teams without pharma budgets.",
      "Enforcing 'write your own English prose' with AI detectors entrenches brutal global inequity: non-native English speakers spend ~50% longer writing papers and face 2.5× more language rejections (Amano et al., PLOS Biol 2023), while GPT detectors falsely flag 61.2% of their human English as AI (Liang et al., Patterns 2023).",
    ],
    steelmanHeadline: "Authorship must remain tied to real intellectual ownership",
    steelmanBody:
      "Slapping your name onto an unexamined, prompt-generated opinion piece with zero intellectual sweat really is misconduct. The fix is enforcing accountability and verifiable contribution, not banning drafting assistance.",
    keyStat: {
      value: "61.2%",
      label: "Human non-native English essays falsely flagged by AI detectors (vs 5.2% native)",
      source: "Liang et al., Patterns 2023",
    },
    refIds: [12, 13],
  },
  "claim-6": {
    id: "claim-6",
    number: 6,
    shortTitle: "Weak Preprint vs. Randomized Evidence",
    category: "evidence",
    verdict: "Weak Citation / Socrates Fallacy",
    excerpt:
      "an entire profession might gradually lose its capacity to question and redefine its goals... This has been termed ‘metacognitive laziness’.",
    counterHeadline: "Citing an 18-person un-peer-reviewed preprint while ignoring Science RCTs",
    counterPoints: [
      "In an editorial defending rigorous peer-reviewed publishing, Misselbrook rests 'metacognitive laziness' on Kosmyna et al. (2025)—an un-peer-reviewed arXiv preprint of just 54 participants that dropped to only 18 people in its critical crossover arm, heavily criticized by neuroscientists for underpowered EEG reverse inference.",
      "Meanwhile, Noy & Zhang's 453-person randomized trial in Science (2023) found generative AI cut writing time by 40%, boosted blind-rated quality by 18%, narrowed skill gaps, and shifted human time AWAY from rough drafting and TOWARD higher-order idea generation and editing.",
      "Socrates warned in Phaedrus that writing itself would ruin human memory. Offloading prose mechanics frees finite clinician bandwidth for harder thinking—like bedside judgment and trial design.",
    ],
    steelmanHeadline: "Trainee deskilling is a real pedagogical challenge",
    steelmanBody:
      "Automation bias is documented in aviation and diagnostic imaging. Medical education must evolve to train critical appraisal and adversarial scepticism—just as engineering adapted to calculators rather than banning them from journals.",
    keyStat: {
      value: "−40%",
      label: "Writing time saved while shifting humans to ideation & critical editing",
      source: "Noy & Zhang, Science 2023 (n=453)",
    },
    refIds: [7, 8],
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
      "Microscopes, MRI scanners, PubMed's neural indexer (MTIX), and statistical packages have zero qualia—yet modern medicine would collapse without them.",
    ],
    steelmanHeadline: "Human anthropomorphism can distort judgment",
    steelmanBody:
      "Pollak et al. (2026) rightly observe that fluent text triggers human social-cognition instincts. Remembering that LLMs are tools—not sentient colleagues—is healthy hygiene, and completely compatible with using them to write better.",
    keyStat: {
      value: "40M+",
      label: "PubMed citations now indexed via NLM's non-conscious neural model (MTIX)",
      source: "US National Library of Medicine, 2024–2026",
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
      "Claiming LLMs 'have no goals other than to keep us engaged' caricatures enterprise and scientific models as ad-driven social media bots, ignoring open-weight models and strict precision-tuned research pipelines.",
      "Working backwards from medicine's actual value—reducing preventable human suffering—demands deploying every safe tool that speeds validated evidence from bench to bedside (currently a 17-year lag) and rescues the ~50% of completed trials that go unpublished.",
    ],
    steelmanHeadline: "Corporate incentives deserve scrutiny",
    steelmanBody:
      "Commercial models built by a few tech companies can exhibit sycophancy and Western data skews. That is an argument for open-weight models, transparency, and strong clinical governance—not a blanket ban on AI-assisted prose.",
    keyStat: {
      value: "17 yrs / 85%",
      label: "Average bench-to-bedside lag & estimated avoidable biomedical research waste",
      source: "Morris et al. 2011; Chalmers & Glasziou, Lancet 2009",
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
    counterHeadline: "Slop is a property of laziness, not keyboards—and AI now beats human peer review",
    counterPoints: [
      "Human-written slop plagued medical journals for decades (jargon-choked prose, salami-sliced studies, unreproducible claims). Meanwhile, human-directed AI output routinely outperforms unassisted human prose in blind evaluations.",
      "Genre matters: an 'authentic personal voice' may suit a reflective essay, but patients do not care about the literary voice of a CONSORT trial's Methods section—they care about accuracy, completeness, and speed.",
      "Worse, BJGP's companion policy also threatens to strike out AI-assisted peer reviews—right after an October 2026 Harvard study (King & Worthington) found blinded former journal editors preferred AI reviews over 134 paid, hand-picked expert human reviews 87% of the time, with nearly 3× fewer factual errors (5.5% vs. 15.9%).",
    ],
    steelmanHeadline: "Unedited one-prompt spam is a real headache for editors",
    steelmanBody:
      "Journals genuinely saw a 2026 wave of low-effort single-author opinion submissions. The remedy is raising the bar on empirical substance, verifiable data, and automated triage—not dismissing all AI-assisted text as slop.",
    keyStat: {
      value: "87% / 3×",
      label: "Blinded editor preference for AI reviews, with 3× fewer factual errors than paid experts",
      source: "King & Worthington, Harvard IQSS Oct 2026",
    },
    refIds: [1, 8, 15],
  },
  "claim-10": {
    id: "claim-10",
    number: 10,
    shortTitle: "The Self-Contradiction in Acknowledgements",
    category: "policy",
    verdict: "Internal Contradiction",
    excerpt:
      "I used Google, Google Scholar, the RSM Library search facility and ChatGTP Plus/GTP-6 for background research. AI was not used for any drafting, structuring, or text generation.",
    counterHeadline: "AI already co-determined his research—and his hand-typed prose still has typos",
    counterPoints: [
      "Misselbrook argues LLMs 'should not co-determine our knowledge systems', yet cheerfully uses ChatGPT for background research! Letting an LLM decide which papers, arguments, and framings enter your mind shapes your knowledge system far more subtly than letting it copy-edit your prose.",
      "Drawing an absolute moral wall at sentence generation while blessing AI-mediated discovery is philosophically arbitrary.",
      "Even the typo in his own hand-typed disclosure ('ChatGTP Plus/GTP-6') quietly reminds us that human keystrokes are neither infallible nor the true locus of scholarly rigour.",
    ],
    steelmanHeadline: "Transparent disclosure is genuinely admirable",
    steelmanBody:
      "Misselbrook models good practice by explicitly stating which tools he used and verifying his references directly. That exact model—radical transparency plus human verification—should replace blanket prose bans.",
    keyStat: {
      value: "100%",
      label: "Transparency achieved via honest disclosure—zero AI detectors required",
      source: "Misselbrook Acknowledgements, BJGP Dec 2026",
    },
    refIds: [2],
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
    label: "Protect Legacy Journals & Artisanal Primacy",
    tagline:
      "When your implicit objective is preserving the 17th-century journal craft and the aesthetic of hand-typed authorship:",
    badge: "Status Quo Frame",
    implications: [
      {
        dimension: "Prose & Authorship",
        outcome:
          "Ban AI-assisted drafting; police manuscripts with commercial AI detectors regardless of empirical accuracy.",
      },
      {
        dimension: "Peer Review",
        outcome:
          "Strike out AI-assisted peer reviews even when blinded journal editors rate them higher with 3× fewer errors.",
      },
      {
        dimension: "Global Equity",
        outcome:
          "Maintain the ~50% English-writing penalty on non-native researchers and risk 61% false-positive detector flags.",
      },
      {
        dimension: "Knowledge Format",
        outcome:
          "Keep wrapping structured medical discoveries inside static, paywalled/high-APC narrative PDFs.",
      },
    ],
  },
  patients: {
    label: "Maximize Patient Health & Scientific Flourishing",
    tagline:
      "When you work backwards from the actual North Star of medicine—faster, better science and fewer preventable deaths:",
    badge: "Patient-First Frame",
    implications: [
      {
        dimension: "Prose & Authorship",
        outcome:
          "Judge verifiable truth, open data, and human accountability—just as we judge Prime Ministers with speechwriters and trialists with medical writers.",
      },
      {
        dimension: "Peer Review",
        outcome:
          "Combine AI developmental critique and deterministic citation auditing with human editorial judgment on novelty and clinical meaning.",
      },
      {
        dimension: "Global Equity",
        outcome:
          "Eliminate Anglophone writing barriers so busy GPs and global researchers publish the ~50% of studies currently lost to desk drawers.",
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
      "This article was conceived, directed, challenged, and verified by a human, with its prose drafted iteratively alongside Gemini 4 Neon. Under the BJGP’s new policy, commercial AI-detection software would flag it for rejection before anyone weighed its argument. That single fact exposes the flaw at the heart of David Misselbrook’s defence of the ban.",
      "Before deciding whether large language models (LLMs) should help write medical papers, we must answer a prior question: what is the goal? If the goal is protecting the business model of legacy journals or preserving a comforting sense of human literary primacy, then insisting that humans hand-type every sentence makes intuitive sense. If the goal is a flourishing future in which science moves faster and patients live longer, healthier lives, then working backwards from that goal points in the opposite direction.",
    ],
  },
  {
    heading: "Fighting the last war on hallucinations",
    paragraphs: [
      "Misselbrook builds his case on a caricature of LLMs frozen in 2023: opaque calculating machines that ‘hallucinate’ like an unreliable intern you would not trust to send an email unchecked. The risk is real—a 2026 Lancet audit of 2.5 million biomedical papers found fabricated citations jumped twelve-fold between 2023 and early 2026, reaching 1 in 277 papers.",
      "Yet the intern analogy destroys his own conclusion. In medicine, we do not ban junior colleagues from drafting notes because they require supervision; we verify their work and sign our names. More importantly, policy built around ungrounded chatbots ignores an unmistakable empirical trend. On grounded retrieval-augmented generation (RAG) benchmarks such as Vectara’s leaderboard, hallucination rates fell from 10–20% in late 2023 to 1.8–4.5% by late 2026. Pairing frontier models with live retrieval pushes SimpleQA factual accuracy past 93%, while clinical RAG pipelines have already achieved 0% hallucination across complex radiology consultations. Recent policy evaluations highlight sharp further gains from calibrated abstention—teaching models to say ‘I don’t know’—and runtime verification loops.",
      "Even if grounded scientific workflows sit near 95–98% fidelity today, error rates have been halving roughly every 12–18 months. Paired with deterministic reference-checking—which the BJGP itself is now deploying using AI, having found zero fabricated citations in its own archive—factual reliability is converging rapidly toward 99.9%+. Banning AI-assisted drafting because early chatbots hallucinated is like banning electronic calculators because a 1970s prototype had a rounding bug.",
    ],
  },
  {
    heading: "Semantics, speechwriters, and accountability",
    paragraphs: [
      "Much of Misselbrook’s philosophical objection rests on semantics and a strawman. Debating whether an LLM possesses ‘understanding in a proper sense’ or Thomas Nagel’s subjective consciousness—whether ‘there is something that it is like’ to be an LLM—answers a question nobody asked. Neither R, nor a microscope, nor the National Library of Medicine’s neural network indexer (MTIX) has qualia. Consciousness is required for moral agency, not for rendering structured data into clear prose.",
      "Nor is delegating prose drafting akin to academic misconduct. Prime Ministers rely on speechwriters, senior judges rely on clerks, and clinical trialists have long relied on professional medical writers acknowledged under ICMJE guidelines. Nobody calls this fraud, because accountability attaches to the human who puts their name on the claim and answers for every word—not whose fingers struck the keyboard.",
      "Misselbrook’s own bright line collapses on the page. In his Acknowledgements, he discloses using ChatGPT for background research while forbidding it for drafting. Yet letting an AI filter which literature and framings reach your mind shapes your knowledge system far more subtly than letting it polish a Methods section. Meanwhile, his warning of ‘metacognitive laziness’ leans on an un-peer-reviewed preprint whose crossover arm shrank to 18 participants, while overlooking a 453-person Science trial showing generative AI cut writing time by 40%, raised blind-rated quality by 18%, and shifted human time toward higher-order ideation and editing. Even in the Nature survey he cites, 90% of researchers deemed disclosed AI editing acceptable, and 65% accepted AI first drafts.",
    ],
  },
  {
    heading: "The invisible ethics of delay and exclusion",
    paragraphs: [
      "Medical ethics suffers from severe omission bias: one visible AI error provokes outrage, while the silent catastrophe of slow science passes unremarked. PubMed now exceeds 40 million citations and grows by over a million papers annually. Bench-to-bedside translation averages 17 years, and roughly 85% of biomedical research investment is avoidably wasted—driven heavily by the ~50% of completed trials that go unpublished or inadequately reported. Frontline GPs and clinical teams leave valuable audits and negative results in desk drawers because crafting 3,000 words of journal-ready English takes weeks of unpaid evenings.",
      "Worse, enforcing ‘write your own prose’ with AI detectors entrenches global inequity. Non-native English speakers already spend ~50% more time writing papers in English and suffer 2.5 times more language-based rejections, while GPT detectors falsely flag an average of 61.2% of their human-written English as AI-generated (versus 5.2% for native speakers). Prohibition does not bring transparency; it punishes global and neurodivergent clinicians while driving honest tool use underground. Meanwhile, where healthcare embraces AI—compressing drug discovery timelines, matching trial patients, and deploying ambient scribes that cut charting time and lower clinician burnout from 51.9% to 38.8%—the gains are measured in human lives and preserved capacity to care.",
    ],
  },
  {
    heading: "Humans’ true role — and the future of journals",
    paragraphs: [
      "Rejecting Luddite bans does not mean ignoring genuine risks. Submission spam, epistemic homogenization across a handful of commercial models, and late-stage biological complexity (where 40–50% of drugs still fail clinical efficacy) all demand rigorous governance—not blind hype. Yet banning AI from drafting and peer review collides head-on with emerging evidence. An October 2026 Harvard study comparing AI reviews against 134 paid, hand-picked expert human reviews found blinded former journal editors preferred the AI critique in 87% of cases—and human experts made nearly three times as many factual errors contradicted by the manuscript (15.9% versus 5.5%). While developmental critique differs from final editorial gatekeeping, striking out AI-assisted reviews discards a clear quality gain. The answer is judging verifiable outputs (open data, preregistration, reproducible code, automated citation audits, and transparent disclosure), not policing keyboard purity.",
      "Humans retain an irreplaceable role in science, just not where Misselbrook looks for it. Our unique contribution is not laboriously typing IMRaD boilerplate. It is moral and fiduciary accountability; noticing clinical anomalies in consultation rooms; choosing which human suffering matters; weighing messy value trade-offs; designing experiments; and applying adversarial scepticism to every machine output.",
      "Finally, defending hand-typed prose defends a 17th-century container. Academic publishing remains a bizarre closed-door ecosystem in which publicly funded scientists do the work and peer review for free, only for commercial oligopolies to charge up to $10,400–$12,850 in publishing fees at 35–38% operating margins to lock knowledge inside static PDFs. Even non-profit journals like the BJGP sit inside that narrative bottleneck. Inevitably, scientific publishing must evolve toward open, structured, machine-verifiable living evidence—rendered on demand into clear summaries for clinicians and patients in every language.",
      "Slowing down scientific communication to protect an artisanal feeling of human authorship is not the ethically cautious choice; it carries an uncounted cost in delayed care and unnecessary deaths. We want verified truth, accountable clinicians, and every safe tool that accelerates better health. No gatekeeping please — patients are waiting.",
    ],
  },
];

export const RISK_NUANCES = [
  {
    risk: "Hallucinated Citations & Subtle Drift",
    reality:
      "Topaz et al. (Lancet 2026) documented a 12× surge in fabricated references to 1 in 277 biomedical papers.",
    whyBanFails:
      "Human citation errors predate AI, and light paraphrasing trivially defeats AI-text detectors.",
    realFix:
      "Deterministic DOI/reference verification at submission (which BJGP itself is deploying with AI) + RAG grounding.",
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
      "A blanket English prose ban excludes non-native researchers far more severely than AI homogenizes them.",
    realFix:
      "Support diverse open-weight models, multilingual publishing, and editorial evaluation of conceptual novelty.",
  },
  {
    risk: "Late-Stage Biological Reality",
    reality:
      "AI has not repealed human biology: 40–50% of drugs still fail clinical efficacy in Phase II/III (average asset cost >$2.6B).",
    whyBanFails:
      "Hype and Luddism are mirror errors; slowing scientific reporting does nothing to solve biological attrition.",
    realFix:
      "Pair upstream AI speed with rigorous empirical clinical validation (FDA/EMA 2026 Good AI Practice principles).",
  },
  {
    risk: "Trainee Deskilling & Automation Bias",
    reality:
      "Over-reliance without training can weaken critical appraisal, as documented in aviation and diagnostic CADe.",
    whyBanFails:
      "Banning tools from journals doesn't fix medical training—just as engineering didn't ban calculators from papers.",
    realFix:
      "Redesign medical education around adversarial verification, experimental design, and auditing AI outputs.",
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
    title: "Synthesizing 40M+ Papers Instantly",
    detail:
      "Scanning cross-disciplinary literature, spotting contradictions, and keeping living evidence current beyond human reading speed.",
  },
  {
    title: "Rescuing the Unpublished 50%",
    detail:
      "Turning busy clinicians' structured audit notes, negative trials, and tables into clear, CONSORT/STROBE-compliant manuscripts.",
  },
  {
    title: "Deterministic Verification & Peer Critique",
    detail:
      "Auditing every citation, checking statistical consistency, and providing developmental peer critique with 3× fewer factual errors.",
  },
  {
    title: "Universal Translation & Accessibility",
    detail:
      "Eliminating the 50% Anglophone writing tax and rendering verified evidence into plain language for patients in every tongue.",
  },
];

export const PUBLISHING_COMPARISON = [
  {
    dimension: "Economic Model",
    legacy:
      "Publicly funded scientists research, write, and peer-review for free; oligopolies charge up to $10,400–$12,850 APCs at 35–38% operating margins.",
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
      "Two unpaid, overworked volunteers spending months checking prose—while 15.9% of even elite paid human review claims contradict the paper.",
    future:
      "Continuous post-publication review: instant AI statistical, citation, and methodological audits paired with human judgment on clinical meaning.",
  },
  {
    dimension: "Language & Reach",
    legacy:
      "Idiomatic British/American English gatekeeping that rejects non-native scientists 2.5× more often and locks patients out of medical findings.",
    future:
      "Publish verified structured findings once; render accurate, calibrated summaries on demand for specialists, GPs, and patients in any language.",
  },
];
