/** Research areas and the JRC-AI collaboration. Source: CV. */

export interface ResearchArea {
  id: string;
  title: string;
  summary: string;
  work: { label: string; href: string }[];
}

export const researchAreas: ResearchArea[] = [
  {
    id: "trustworthy-ml",
    title: "Trustworthy and Secure Machine Learning",
    summary:
      "Treating model outputs and evaluation results as claims to be verified rather than taken at face value — from auditing the scorers behind a published benchmark to securing systems against untrusted proposals. Earlier faculty-guided work applied machine learning to IoT security on the CICIoT2023 dataset.",
    work: [
      { label: "ARGUS", href: "/projects/argus" },
      { label: "MMKC-Bench audit", href: "/research#jrc-ai" },
      { label: "ML for IoT security", href: "/research#earlier-work" },
    ],
  },
  {
    id: "agent-oversight",
    title: "AI Agent Reliability, Auditing and Oversight",
    summary:
      "Separating what an agent proposes from what a system is allowed to do. In ARGUS, LLM agents, graph heuristics and runbooks propose recovery actions through Model Context Protocol tools, while a server-side bounded audit decides — committing only the cheapest action that meets recovery, error-budget and no-harm conditions, or none at all.",
    work: [
      { label: "ARGUS", href: "/projects/argus" },
      { label: "Paper [2]", href: "/publications#pub-2" },
    ],
  },
  {
    id: "knowledge-graphs",
    title: "Knowledge Graphs and Graph-Based Reasoning",
    summary:
      "Representing infrastructure as graphs so that reasoning about failures is explicit and inspectable: a FalkorDB property graph of services and call edges (with retry, timeout and breaker settings) serves as a digital twin in ARGUS, and forward breadth-first search over a dependency graph estimates blast radius in IncidentMind.",
    work: [
      { label: "ARGUS", href: "/projects/argus" },
      { label: "IncidentMind", href: "/projects/incidentmind" },
    ],
  },
  {
    id: "multimodal",
    title: "Multimodal AI and Vision-Language Models",
    summary:
      "Studying how vision-language models weigh documentary evidence against their own parametric memory when the two conflict. Current work reproduces and audits MMKC-Bench and runs preregistered, controlled interventions on InternVL3-8B and Qwen2.5-VL-7B.",
    work: [
      { label: "JRC-AI collaboration", href: "/research#jrc-ai" },
      { label: "Manuscripts [5], [6]", href: "/publications#in-preparation" },
    ],
  },
  {
    id: "decision-support",
    title: "Retrieval-Augmented and Counterfactual Decision Support",
    summary:
      "Answering “what if we take this action?” before acting. IncidentMind combines incident-memory retrieval, dependency-graph reasoning and an explicit statistical estimator to estimate duration, blast radius and affected services for alternative recovery actions, with uncertainty made explicit and the operator kept in the loop.",
    work: [
      { label: "IncidentMind", href: "/projects/incidentmind" },
      { label: "Papers [1], [4]", href: "/publications#pub-1" },
    ],
  },
  {
    id: "reliable-systems",
    title: "Reliable and Adaptive AI Systems",
    summary:
      "Understanding when systems tip into self-sustaining failure and how learning-based controllers can recover them. This includes a queueing model of retry-induced overload, its empirical retry-load boundary, and a counterfactual learner for retry control; and ParallelEarthDAO, a multi-agent, digital-twin governance simulator with explainable outputs.",
    work: [
      { label: "API Reliability Agent", href: "/projects/api-reliability-agent" },
      { label: "ParallelEarthDAO", href: "/projects/parallelearthdao" },
    ],
  },
];

export const jrcAi = {
  title:
    "Multimodal Knowledge Conflicts in Vision-Language Models: Reproduction, Auditing and Controlled Interventions",
  institution: "SDAIA–KFUPM Joint Research Center for AI (JRC-AI)",
  collaborator: "Dr. Sadam Al-Azani, Senior Research Scientist",
  period: "Nov 2026 – Present",
  context:
    "The project builds on MMKC-Bench (AAAI 2026, oral), a benchmark for knowledge conflicts in multimodal models. The methodology, experiments and analyses were developed and conducted independently, under the guidance of Dr. Al-Azani.",
  question:
    "When a vision-language model is given documentary evidence that conflicts with what it already “knows”, does it use the evidence — and are the benchmark’s measurements of this behaviour reliable?",
  stages: [
    {
      key: "reproduce",
      label: "Reproduction and audit",
      status: "Completed",
      body: "Reproduced the InternVL3-8B baseline — 8,757 predictions across context–memory (CM), inter-context (IC), closed-book and two conflict-detection tasks — and separated two scorer issues. CM “irrelevant” answers were overstated (8.6% vs. ≈2.0% audited). IC non-answers came from a prompt-assembly defect, which inflated the reported 12.2% (genuine wrong answers ≈1.25%).",
    },
    {
      key: "interventions",
      label: "Controlled interventions",
      status: "Completed",
      body: "Designed preregistered experiments (3,648 calls) on prompt segmentation and query-image references, with placebo, image-order-swap and true-document controls, analysed with Holm-corrected McNemar tests. Segmentation raised IC accuracy by 12.1 pp on 240 items (95% CI 6.6–17.4), while a larger 21.3 pp combined gain partly reflected closed-book memory. Across all 3,146 conflict items, segmentation raised IC accuracy by 18.0 pp and CM by 5.3 pp — mainly through greater reliance on the model’s own memory rather than better use of documentary evidence.",
    },
    {
      key: "binding",
      label: "Referential binding",
      status: "Completed",
      body: "Naming the query image cut false-document adoption by 23.2 pp compared with a generic reference (1,855 calls). With image order reversed, naming the query image cut it by 15.4 pp and naming the evidence image raised it by 8.9 pp — so the effect follows the image’s role, not its position or label.",
    },
    {
      key: "cross-model",
      label: "Cross-model and ongoing work",
      status: "In progress",
      body: "A 400-call Qwen2.5-VL-7B pilot reproduced the baseline within the reported confidence interval, with no statistically established segmentation benefit. A further experiment (5,985 InternVL and 383 Qwen screening calls) ran without failures and has been audited; its interpretation, a follow-up Qwen study and a preregistered next stage are underway.",
    },
  ],
  figures: [
    { value: "8,757", label: "baseline predictions reproduced and audited (InternVL3-8B)" },
    { value: "≈1.25%", label: "genuine IC wrong answers, vs. 12.2% reported" },
    { value: "+12.1 pp", label: "IC accuracy from segmentation on 240 items (95% CI 6.6–17.4)" },
    { value: "−23.2 pp", label: "false-document adoption when the query image is named" },
  ],
  manuscripts: [5, 6],
};

export const earlierWork = {
  title: "Machine Learning for IoT Security",
  context: "Faculty-guided research contribution · Prof. Jayshree · Early 2025",
  detail:
    "Undergraduate research in my second year on the CICIoT2023 dataset: data preprocessing, exploratory data analysis, and model training and testing.",
};

export const methods = [
  {
    title: "Benchmark reproduction and auditing",
    body: "Re-running published baselines end to end and checking scorers and prompts before trusting the numbers.",
  },
  {
    title: "Preregistered, controlled experiments",
    body: "Hypotheses and analyses fixed in advance, with placebo, order-swap and true-document controls.",
  },
  {
    title: "Counterfactual evaluation",
    body: "Testbeds with hidden ground truth, forked digital twins and comparison against exhaustive oracles.",
  },
  {
    title: "Statistical testing",
    body: "Paired bootstrap, Wilcoxon and McNemar tests, with Holm correction for multiple comparisons.",
  },
  {
    title: "Modelling and simulation",
    body: "Queueing models, discrete-event simulation and graph algorithms (BFS, shortest paths, PageRank).",
  },
  {
    title: "Systems testbeds",
    body: "Fault injection on live Kubernetes clusters and controlled HTTP testbeds (asyncio, Node.js).",
  },
];

/** Open threads and next steps, as stated in the CV. */
export const currentDirections = [
  {
    title: "Evidence use in vision-language models",
    status: "In progress",
    body: "Interpreting a further audited experiment (5,985 InternVL and 383 Qwen screening calls), a follow-up Qwen study, and a preregistered next stage of the MMKC-Bench work.",
    href: "/research#jrc-ai",
  },
  {
    title: "Re-auditing inconsistency metrics",
    status: "Manuscript in preparation [5]",
    body: "A forensic re-audit of inconsistency metrics in multimodal knowledge-conflict benchmarks.",
    href: "/publications#pub-5",
  },
  {
    title: "Image references and prompt segmentation",
    status: "Manuscript in preparation [6]",
    body: "How image references and prompt segmentation shape evidence use in multimodal knowledge conflicts.",
    href: "/publications#pub-6",
  },
  {
    title: "Auditing under distribution shift",
    status: "Future work (ARGUS)",
    body: "Evaluating audited recovery decisions under structural distribution shifts and through emulation.",
    href: "/projects/argus",
  },
  {
    title: "Precedent-grounded counterfactual estimation",
    status: "Journal manuscript in preparation [4]",
    body: "An extended journal version of IncidentMind for cloud-native systems.",
    href: "/publications#pub-4",
  },
];
