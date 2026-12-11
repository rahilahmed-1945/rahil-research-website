/**
 * Core profile content. Source of truth: Rahil Ahmed's CV (public/Rahil_Ahmed_CV.pdf).
 * Edit here to update text across the site.
 */

export const profile = {
  name: "Rahil Ahmed",
  headline: "AI/ML Researcher | Trustworthy AI | Intelligent Systems",
  role: "Undergraduate researcher in Computer Science and Engineering",
  location: "Hyderabad, India",
  email: "rahilahmed1305@gmail.com",
  linkedin: "https://linkedin.com/in/rahil-ahmed-8603bb279",
  linkedinHandle: "rahil-ahmed-8603bb279",
  cv: {
    href: "/Rahil_Ahmed_CV.pdf",
    filename: "Rahil_Ahmed_CV.pdf",
    size: "205 KB",
  },
  /** Short description used for SEO and social previews. */
  description:
    "Rahil Ahmed is an undergraduate AI/ML researcher working on trustworthy AI: auditing untrusted LLM-agent outputs, knowledge-graph reasoning, retrieval-based counterfactual decision support and evidence reliability in vision-language models.",
  /** One-sentence research statement shown prominently on the home page. */
  statement:
    "I study how to check what AI systems propose before we rely on it — auditing the actions of untrusted LLM agents, grounding recovery decisions in knowledge graphs and precedent, and testing whether vision-language models actually use the evidence they are given.",
  intro: [
    "I am an undergraduate researcher in computer science working on trustworthy, reliable and intelligent systems, with research experience in AI-agent auditing, knowledge-graph reasoning and retrieval-based decision support.",
    "My first-author paper IncidentMind, presented at IEEE ICCMM 2026 and recognised with the Best Research Paper Award, develops retrieval-based counterfactual decision support for incident recovery. ARGUS, currently under review, audits untrusted recovery proposals from LLM agents using knowledge graphs, digital twins and bounded verification.",
    "I am currently collaborating with Dr. Sadam Al-Azani at the SDAIA–KFUPM Joint Research Center for AI (JRC-AI) on evidence reliability and knowledge conflicts in vision-language models, through benchmark reproduction, evaluation auditing and controlled experiments.",
  ],
  interests: [
    "Trustworthy and secure machine learning",
    "Security, reliability and oversight of AI agents",
    "Auditing untrusted model outputs and agent actions",
    "Knowledge-graph reasoning",
    "Retrieval-augmented and counterfactual decision support",
    "Robust and adaptive AI systems",
    "Multimodal model evaluation",
    "Natural language processing",
  ],
} as const;

/** Research questions shown on the home page; each maps to concrete work described in the CV. */
export const researchQuestions = [
  {
    question: "Do vision-language models use the evidence they are given?",
    answer:
      "Reproducing and auditing MMKC-Bench, and running preregistered interventions on how prompts and image references shape evidence use under knowledge conflicts.",
    work: "JRC-AI collaboration · ongoing",
    href: "/research#jrc-ai",
  },
  {
    question: "Can we act on an AI agent’s proposal without trusting the agent?",
    answer:
      "ARGUS lets LLM agents and heuristics propose recovery actions, but commits only actions that pass a bounded audit on a forked digital twin.",
    work: "ARGUS · under review",
    href: "/projects/argus",
  },
  {
    question: "What would happen if we took this recovery action?",
    answer:
      "IncidentMind estimates duration, blast radius and affected services for alternative actions from incident precedent and dependency-graph reasoning, with explicit uncertainty.",
    work: "IncidentMind · IEEE ICCMM 2026",
    href: "/projects/incidentmind",
  },
  {
    question: "When does retry-induced overload become self-sustaining?",
    answer:
      "A queueing model with a proved bound, tested in 19,770 preregistered simulator runs and an HTTP testbed, plus learning-based retry control.",
    work: "API Reliability Agent · related submission [3]",
    href: "/projects/api-reliability-agent",
  },
] as const;

export const recent = [
  {
    when: "Nov 2026",
    text: "Began a research collaboration with Dr. Sadam Al-Azani (SDAIA–KFUPM JRC-AI) on multimodal knowledge conflicts in vision-language models.",
    href: "/research#jrc-ai",
  },
  {
    when: "2026",
    text: "IncidentMind presented at IEEE ICCMM 2026 and included in the IEEE proceedings — Best Research Paper Award.",
    href: "/publications#pub-1",
  },
  {
    when: "Under review",
    text: "Two papers — on auditing untrusted recovery proposals (ARGUS) and on the onset of retry storms — submitted to INSPIRE-STEMAL 2027 (Springer).",
    href: "/publications#under-review",
  },
] as const;
