/** Education, experience, awards and skills. Source: CV. */

export const education = [
  {
    degree: "B.Tech, Computer Science and Engineering",
    institution: "Malla Reddy College of Engineering and Technology (MRCET), Hyderabad, India",
    period: "Aug 2023 – May 2027 (expected)",
    detail: "CGPA 8.78 / 10",
  },
];

export interface ExperienceItem {
  title: string;
  org: string;
  period: string;
  detail?: string;
  href?: string;
}

export const researchExperience: ExperienceItem[] = [
  {
    title: "Research Collaboration",
    org: "SDAIA–KFUPM Joint Research Center for AI (JRC-AI) · with Dr. Sadam Al-Azani, Senior Research Scientist",
    period: "Nov 2026 – Present",
    detail:
      "Multimodal knowledge conflicts in vision-language models: reproduction and audit of MMKC-Bench (AAAI 2026, oral), preregistered controlled interventions, and cross-model studies. Methodology, experiments and analyses developed and conducted independently.",
    href: "/research#jrc-ai",
  },
  {
    title: "Faculty-Guided Research Contribution",
    org: "Prof. Jayshree · Machine Learning for IoT Security",
    period: "Early 2025",
    detail:
      "Undergraduate research in second year on the CICIoT2023 dataset: data preprocessing, exploratory data analysis, and model training and testing.",
    href: "/research#earlier-work",
  },
];

export const professionalExperience: ExperienceItem[] = [
  {
    title: "AI Intern",
    org: "BharatVersity",
    period: "Jun 2025 – Aug 2025",
    detail:
      "Developed an AI tax-optimisation system for income analysis and personalised tax-saving advice.",
  },
];

export const leadership: ExperienceItem[] = [
  {
    title: "Public Relations Lead (Core Team)",
    org: "Google Developer Groups On Campus, MRCET",
    period: "Sep 2026 – Present",
  },
  {
    title: "Student Placement Coordinator",
    org: "Malla Reddy College of Engineering and Technology",
    period: "Feb 2026 – Present",
  },
];

export const awards = [
  {
    category: "Research award",
    items: [
      {
        name: "Best Research Paper Award",
        detail: "IEEE ICCMM 2026, for IncidentMind [1]",
        href: "/publications#pub-1",
      },
    ],
  },
  {
    category: "First place",
    items: [
      { name: "IEEEXTRM Hackathon", detail: "IEEE SNIST SB, 2026" },
      { name: "upGrad AI-Verse Hackathon" },
    ],
  },
  {
    category: "Second place",
    items: [
      { name: "INVENZA’26 Ideathon", detail: "Geethanjali College" },
      { name: "Inter-Department Hackathon", detail: "SNIST" },
    ],
  },
  {
    category: "Other placements",
    items: [
      { name: "5th place", detail: "WeMakeDevs × Kestra (international)" },
      { name: "Top 50 of 5,000+ participants", detail: "WeMakeDevs × Coral" },
    ],
  },
];

export const skills = [
  {
    group: "AI agents and systems",
    items: [
      "LLM agents",
      "Multi-agent systems",
      "Model Context Protocol (MCP)",
      "Retrieval-augmented generation (RAG)",
      "LLM APIs",
      "Digital twins",
    ],
  },
  {
    group: "Knowledge representation and data",
    items: ["Knowledge graphs", "Graph algorithms", "FalkorDB", "Cypher", "ChromaDB", "MongoDB", "SQL"],
  },
  {
    group: "Machine learning",
    items: [
      "Vision-language models (InternVL3-8B, Qwen2.5-VL-7B)",
      "scikit-learn",
      "TensorFlow",
      "Reinforcement and bandit learning",
      "OpenCV",
      "MediaPipe",
    ],
  },
  {
    group: "Research methods and evaluation",
    items: [
      "Benchmark reproduction and auditing",
      "Controlled and preregistered experiments",
      "Counterfactual evaluation",
      "VLM evaluation",
      "Paired bootstrap",
      "Wilcoxon and McNemar tests",
      "Holm correction",
    ],
  },
  {
    group: "Algorithms and modelling",
    items: ["BFS", "Shortest paths", "PageRank", "Discrete-event simulation", "Queueing models"],
  },
  {
    group: "Programming and scientific computing",
    items: ["Python", "Java", "JavaScript", "TypeScript", "NumPy", "Pandas", "SciPy"],
  },
  {
    group: "Systems and infrastructure",
    items: ["Kubernetes (fault injection)", "Docker", "FastAPI", "Git", "Kaggle GPU pipelines"],
  },
];
