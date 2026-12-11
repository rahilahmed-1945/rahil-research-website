/** Research projects. Source: CV. Diagrams live in src/components/diagrams. */

export type DiagramKey = "incidentmind" | "argus" | "retry" | "parallelearth";

export interface ProjectSection {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  /** Full paper / project title when it differs from the short name. */
  formalTitle?: string;
  role: string;
  status: string;
  summary: string;
  highlights: { value: string; label: string }[];
  diagram: { key: DiagramKey; caption: string };
  sections: ProjectSection[];
  technologies: string[];
  publications: number[];
}

export const projects: Project[] = [
  {
    slug: "incidentmind",
    title: "IncidentMind",
    tagline: "What-if recovery decision support for incident management",
    formalTitle:
      "IncidentMind: A Retrieval-Augmented Architecture for What-If Recovery Decision Support in Incident Management for IoMT-Enabled Healthcare Systems Using Deep Learning",
    role: "First author",
    status: "IEEE ICCMM 2026 · Best Research Paper Award",
    summary:
      "Formulates incident recovery as counterfactual decision support: for each alternative recovery action, estimate how long recovery will take, how far the failure will spread and which services will be affected — combining incident-memory retrieval, dependency-graph reasoning and an explicit statistical estimator.",
    highlights: [
      { value: "75.5%", label: "top-1 decision accuracy on 600 held-out incidents" },
      { value: "0.15 vs 0.41 min", label: "regret vs. the strongest of seven baselines" },
      { value: "0.929", label: "interval coverage on a live Kubernetes cluster" },
    ],
    diagram: {
      key: "incidentmind",
      caption:
        "IncidentMind combines three sources of evidence for each alternative action: retrieved precedent from incident memory, forward BFS over the service dependency graph, and an explicit statistical estimator. Estimates are presented to an operator, who makes the decision.",
    },
    sections: [
      {
        id: "problem",
        title: "Problem",
        paragraphs: [
          "When an incident is in progress, responders must choose between alternative recovery actions without seeing how each choice would play out. IncidentMind turns that choice into a counterfactual question: for every candidate action, what are the expected recovery duration, blast radius and set of affected services?",
        ],
      },
      {
        id: "motivation",
        title: "Motivation",
        paragraphs: [
          "Recovery decisions are made under time pressure, and their consequences propagate through service dependencies. Past incidents carry evidence about how similar actions turned out, and the dependency structure constrains where a failure can spread. The aim is to make that evidence — and the uncertainty around it — explicit, while leaving the final decision with the operator. The paper studies this setting for IoMT-enabled healthcare systems; an extended version in preparation addresses cloud-native systems.",
        ],
      },
      {
        id: "architecture",
        title: "Architecture",
        bullets: [
          "Incident-memory retrieval: past incidents are embedded with sentence embeddings (all-MiniLM-L6-v2) and stored in ChromaDB, so that precedent relevant to the current incident can be retrieved.",
          "Dependency-graph reasoning: forward breadth-first search from the faulty service over the dependency graph identifies the services an action’s outcome can reach.",
          "Explicit statistical estimator: retrieved precedent and graph structure are combined by a robust statistical estimator that produces per-action estimates with intervals.",
          "Operator-in-the-loop by design: the system ranks and explains alternatives; it does not act on its own.",
        ],
      },
      {
        id: "methodology",
        title: "Methodology",
        bullets: [
          "A synthetic testbed with hidden counterfactual ground truth, so that the outcome of every alternative action — not only the one taken — is known for evaluation.",
          "Evaluation on 600 held-out incidents against seven baselines, measuring top-1 decision accuracy and regret.",
          "A live Kubernetes cluster with 96 fault injections, used to test whether propagation delays can be reconstructed out of sample.",
          "Targeted studies of uncertainty: behaviour on unseen fault types and under sparse precedent.",
        ],
      },
      {
        id: "implementation",
        title: "Technical implementation",
        bullets: [
          "Implemented in Python, with sentence embeddings (all-MiniLM-L6-v2) and a ChromaDB vector store for incident memory.",
          "Graph traversal over the service dependency graph for propagation and blast-radius estimation.",
          "Robust statistical estimation, a novelty-aware fallback for faults without close precedent, and moderated dispersion for interval estimates.",
          "Fault injection on Kubernetes for the live-cluster evaluation.",
        ],
      },
      {
        id: "evaluation",
        title: "Experimental evaluation",
        bullets: [
          "Synthetic testbed (600 held-out incidents, seven baselines): 75.5% top-1 decision accuracy, and regret of 0.15 min vs. 0.41 min for the strongest baseline.",
          "Live Kubernetes cluster (96 fault injections): propagation delays reconstructed within 181 ms out of sample, with 0.929 interval coverage.",
        ],
      },
      {
        id: "findings",
        title: "Key findings",
        bullets: [
          "Combining precedent, dependency structure and an explicit estimator reached 75.5% top-1 decision accuracy, with regret of 0.15 min against 0.41 min for the strongest of seven baselines.",
          "A novelty-aware fallback cut regret on unseen faults by 21.1%.",
          "Moderated dispersion raised interval coverage from 0.11 to 0.78 under sparse precedent (synthetic setting).",
        ],
      },
    ],
    technologies: [
      "Python",
      "Sentence embeddings (all-MiniLM-L6-v2)",
      "ChromaDB",
      "Graph traversal (BFS)",
      "Robust statistical estimation",
      "Kubernetes",
    ],
    publications: [1, 4],
  },
  {
    slug: "argus",
    title: "ARGUS",
    tagline: "Auditing untrusted recovery proposals for metastable failures",
    formalTitle:
      "Auditing Untrusted Recovery Proposals for Metastable Failures with Counterfactual Futures",
    role: "First author",
    status: "Under review [2]",
    summary:
      "A framework in which LLM agents and other proposers may suggest recovery actions, but cannot decide them. Proposals are checked by a bounded, server-side audit that runs each candidate against a forked digital twin and commits only the cheapest action meeting recovery, error-budget and no-harm conditions — or reports that no safe action exists.",
    highlights: [
      { value: "81 / 81", label: "decision points matched an exhaustive oracle" },
      { value: "44", label: "simulated service topologies" },
      { value: "42.2", label: "simulations saved per audit, on average, by qualifying proposals" },
    ],
    diagram: {
      key: "argus",
      caption:
        "Untrusted proposers explore a readable digital twin through MCP tools; a separate hidden world graph cannot be queried by them. The server — not the proposer — decides, by auditing candidate actions on forked copies of the twin.",
    },
    sections: [
      {
        id: "problem",
        title: "Problem",
        paragraphs: [
          "Metastable failures are failures in which a distributed system remains degraded after the initial trigger has passed, typically sustained by feedback such as retries. Choosing a recovery action is risky: a plausible-looking intervention can make things worse. ARGUS asks how recovery proposals from untrusted sources — including LLM agents — can be used without having to trust them.",
        ],
      },
      {
        id: "motivation",
        title: "Motivation",
        paragraphs: [
          "LLM agents can explore a system and suggest useful actions, but their output is not a guarantee of safety. Rather than trying to make the proposer trustworthy, ARGUS separates proposing from deciding: any proposer can help the search, and only actions that pass an explicit audit are committed.",
        ],
      },
      {
        id: "architecture",
        title: "Architecture",
        bullets: [
          "Knowledge-graph state: service infrastructure is represented as a FalkorDB property graph — services, and call edges annotated with retry, timeout and breaker settings.",
          "Two graphs: a readable digital twin that proposers can inspect, and a hidden “world” graph that proposers cannot query.",
          "Candidate actions are generated from call paths around the fault.",
          "Untrusted proposers — LLM agents, graph-based heuristics such as PageRank, and runbooks — explore the twin through Model Context Protocol (MCP) tools.",
          "The server decides: a bounded audit provably commits only the cheapest action meeting recovery, error-budget and no-harm conditions, or returns NO_SAFE_ACTION.",
        ],
      },
      {
        id: "methodology",
        title: "Methodology",
        bullets: [
          "Counterfactual evaluation: each candidate action runs as a 16-rollout ensemble on a forked copy of the digital twin.",
          "Audited decisions are compared against an exhaustive oracle that evaluates all candidates.",
          "Proposer quality is measured by how much audit work a qualifying proposal saves.",
        ],
      },
      {
        id: "implementation",
        title: "Technical implementation",
        bullets: [
          "Python implementation with FalkorDB as the graph store and Cypher for graph queries.",
          "An MCP server exposes the digital twin to proposers through tools, while keeping the decision logic server-side.",
          "Proposers include LLM agents, graph heuristics (e.g. PageRank) and runbooks, all treated as untrusted.",
        ],
      },
      {
        id: "evaluation",
        title: "Experimental evaluation",
        bullets: [
          "81 decision points across 44 simulated topologies.",
          "Audited decisions matched the exhaustive oracle at all 81 decision points.",
          "Qualifying proposals reduced audit work by 42.2 simulations on average.",
        ],
      },
      {
        id: "findings",
        title: "Key findings and future work",
        bullets: [
          "Untrusted proposals can make auditing cheaper without being trusted: correctness comes from the audit, efficiency from good proposals.",
          "Future work: evaluation under structural distribution shifts and through emulation.",
        ],
      },
    ],
    technologies: [
      "Python",
      "FalkorDB",
      "Cypher",
      "Knowledge graphs",
      "LLM agents",
      "Model Context Protocol",
      "Digital twins",
    ],
    publications: [2],
  },
  {
    slug: "api-reliability-agent",
    title: "API Reliability Agent",
    tagline: "Retry-induced overload, deadline semantics and learned retry control",
    formalTitle:
      "Serving Expired Work: The Retry-Load Boundary, Deadline Semantics, and Retry Control Under Adaptive Clients",
    role: "Research project",
    status: "Related submission [3]",
    summary:
      "Studies how client retries turn a temporary overload into a self-sustaining one when a server keeps serving work whose deadline has already passed — combining a queueing model with a proved bound, large preregistered simulation studies, a real HTTP testbed and learning-based retry control.",
    highlights: [
      { value: "1/3", label: "predicted load bound, bracketed empirically (0.3 vs 0.6)" },
      { value: "19,770", label: "preregistered simulator runs, plus 834 HTTP testbed runs" },
      { value: "30 / 30", label: "seeds in which EXP3 and UCB1 stayed collapsed (simulator)" },
    ],
    diagram: {
      key: "retry",
      caption:
        "The feedback loop studied: attempts that miss their deadline are retried, adding load to a FIFO queue that keeps serving already-expired work. A retry controller sets the retry rate; cancelling expired work is evaluated as an intervention. Studied in a discrete-event simulator and a controlled HTTP testbed.",
    },
    sections: [
      {
        id: "problem",
        title: "Problem",
        paragraphs: [
          "Retries are a standard way for clients to cope with transient errors, but under load they add more work to an already congested server. When the server processes requests whose deadline has already expired, that work is wasted — and the timeouts it causes generate still more retries.",
        ],
      },
      {
        id: "motivation",
        title: "Motivation",
        paragraphs: [
          "Knowing where the boundary lies between recoverable and self-sustaining overload — and what moves it — tells system designers which retry and deadline policies are safe, and gives adaptive controllers a well-defined target.",
        ],
      },
      {
        id: "architecture",
        title: "Model",
        bullets: [
          "A FIFO queue with per-attempt deadlines and capped retries that serves expired work.",
          "Proved an existence bound for self-sustaining overload, set by the attempt multiplier.",
        ],
      },
      {
        id: "methodology",
        title: "Methodology",
        bullets: [
          "Characterised the retry-load boundary in a discrete-event simulator with 19,770 preregistered runs.",
          "Validated it in a controlled HTTP testbed (834 runs) with asyncio and Node.js components.",
          "Compared learning-based retry control — a counterfactual learner that re-scores every retry rate — against textbook EXP3 and UCB1 bandits.",
        ],
      },
      {
        id: "implementation",
        title: "Technical implementation",
        bullets: [
          "Python discrete-event simulation of the queueing model.",
          "asyncio and Node.js HTTP testbeds, including an SDK-style retrying client.",
          "Bandit and reinforcement-learning controllers for the retry rate.",
        ],
      },
      {
        id: "evaluation",
        title: "Experimental evaluation",
        bullets: [
          "In the HTTP testbed, an SDK-style client collapsed at load 0.6 but not at 0.3, bracketing the predicted bound of 1/3.",
          "Cancelling expired work prevented collapse in every configuration tested.",
          "The counterfactual learner recovered from sustained overload in all seeds, where EXP3 and UCB1 stayed collapsed (30/30 seeds, simulator).",
        ],
      },
      {
        id: "findings",
        title: "Key findings",
        bullets: [
          "Cancelling expired work prevented collapse in every configuration tested, pointing to deadline semantics — not only the retry policy — as a lever against retry-induced overload.",
          "In simulation, textbook EXP3 and UCB1 stayed collapsed, while a learner that re-scores every retry rate counterfactually recovered in all seeds.",
        ],
      },
    ],
    technologies: [
      "Python",
      "Discrete-event simulation",
      "Queueing models",
      "Bandit and reinforcement learning",
      "asyncio",
      "Node.js",
    ],
    publications: [3],
  },
  {
    slug: "parallelearthdao",
    title: "ParallelEarthDAO",
    tagline: "AI-enabled multi-agent framework for digital-twin-based governance simulation",
    role: "Project lead",
    status: "Prototype",
    summary:
      "A six-layer prototype in which stakeholder agents with distinct perspectives deliberate on governance proposals, vote through a DAO-inspired mechanism, and receive recommendations whose explanations are tied to computed quantities — with the LLM limited to encoding proposals and verbalising results.",
    highlights: [
      { value: "6", label: "stakeholder agents with distinct preferences and sensitivities" },
      { value: "6", label: "layers in the prototype architecture" },
      { value: "Stake-weighted", label: "quorum and super-majority vote" },
    ],
    diagram: {
      key: "parallelearth",
      caption:
        "Simplified view of the decision workflow. The prototype is organised into six layers, which are not drawn individually here.",
    },
    sections: [
      {
        id: "problem",
        title: "Problem",
        paragraphs: [
          "Governance proposals affect stakeholders with different priorities, costs and risk tolerances. ParallelEarthDAO explores how a multi-agent simulation can surface those differences and produce recommendations that can be inspected rather than taken on trust.",
        ],
      },
      {
        id: "motivation",
        title: "Motivation",
        paragraphs: [
          "LLMs are fluent but can produce reasoning that is not grounded in numbers. The design keeps quantitative evaluation in explicit models — agent preferences, voting rules and a digital-twin simulation — and restricts the LLM to translating between language and structured scores.",
        ],
      },
      {
        id: "architecture",
        title: "Architecture and simulation",
        bullets: [
          "A six-layer prototype in which six stakeholder agents, each with distinct governance perspectives, preferences and cost and risk sensitivities, evaluate and deliberate on proposals.",
          "An LLM encodes each proposal as structured impact, cost and risk scores.",
          "Agents’ final positions feed a DAO-inspired, stake-weighted quorum and super-majority vote.",
        ],
      },
      {
        id: "methodology",
        title: "Explainable evaluation",
        bullets: [
          "A digital-twin simulation scores outcomes against a no-action baseline.",
          "Weight-sensitivity analysis tests how recommendations change with stakeholder weights.",
          "Explanation traces tie each recommendation to computed quantities, which the LLM only verbalises.",
        ],
      },
      {
        id: "findings",
        title: "Role and outcomes",
        bullets: [
          "Led development of the prototype as project lead, including the proposal-analysis and decision workflow.",
          "The result is a working prototype whose recommendations are traceable to explicit computations rather than to free-form model output.",
        ],
      },
    ],
    technologies: ["Multi-agent systems", "LLMs", "Digital twins", "Explainable AI"],
    publications: [],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
