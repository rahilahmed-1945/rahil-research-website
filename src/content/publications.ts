/**
 * Publications, exactly as listed in the CV.
 * Only add `links` that genuinely exist (DOI, PDF, publisher page). Never invent them.
 */

export type PublicationStatus = "published" | "under-review" | "in-preparation";

export interface PublicationLink {
  label: "DOI" | "PDF" | "Publisher" | "arXiv" | "Code";
  href: string;
}

export interface Publication {
  id: number;
  authors: string[];
  title: string;
  /** Venue / status line rendered under the title. */
  venue: string;
  status: PublicationStatus;
  award?: string;
  note?: string;
  /** Internal project page or research section this paper relates to. */
  related?: { label: string; href: string };
  links?: PublicationLink[];
}

export const SELF = "R. Ahmed";

export const publications: Publication[] = [
  {
    id: 1,
    authors: ["R. Ahmed", "P. Sowjanya"],
    title:
      "IncidentMind: A Retrieval-Augmented Architecture for What-If Recovery Decision Support in Incident Management for IoMT-Enabled Healthcare Systems Using Deep Learning",
    venue: "Presented at IEEE ICCMM 2026; included in the IEEE proceedings.",
    status: "published",
    award: "Best Research Paper Award",
    related: { label: "Project", href: "/projects/incidentmind" },
  },
  {
    id: 2,
    authors: ["R. Ahmed", "S. Sana", "P. Sowjanya"],
    title:
      "Auditing Untrusted Recovery Proposals for Metastable Failures with Counterfactual Futures",
    venue: "Submitted to INSPIRE-STEMAL 2027 (Springer).",
    status: "under-review",
    related: { label: "Project", href: "/projects/argus" },
  },
  {
    id: 3,
    authors: ["R. Ahmed", "S. Sana", "P. Sowjanya"],
    title:
      "When Retry Storms Become Reachable: A First-Passage Onset Law for Deadline-Constrained Queues with Capped Retries",
    venue: "Submitted to INSPIRE-STEMAL 2027 (Springer).",
    status: "under-review",
    related: { label: "Related project", href: "/projects/api-reliability-agent" },
  },
  {
    id: 4,
    authors: ["R. Ahmed", "S. Sana", "P. Sowjanya"],
    title:
      "Precedent-Grounded Counterfactual Estimation of Recovery Decision Outcomes in Cloud-Native Systems",
    venue:
      "Extended journal version of [1]; in preparation for submission to an SCI-indexed journal.",
    status: "in-preparation",
    related: { label: "Project", href: "/projects/incidentmind" },
  },
  {
    id: 5,
    authors: ["R. Ahmed"],
    title:
      "Do Multimodal LLMs Really Contradict Themselves? A Forensic Re-Audit of Inconsistency Metrics in Multimodal Knowledge-Conflict Benchmarks",
    venue: "Working title.",
    status: "in-preparation",
    note: "Research conducted under the guidance of Dr. Sadam Al-Azani, SDAIA–KFUPM JRC-AI.",
    related: { label: "Research", href: "/research#jrc-ai" },
  },
  {
    id: 6,
    authors: ["R. Ahmed"],
    title:
      "Image References and Prompt Segmentation Shape Evidence Use in Multimodal Knowledge Conflicts",
    venue: "Working title.",
    status: "in-preparation",
    note: "Research conducted under the guidance of Dr. Sadam Al-Azani, SDAIA–KFUPM JRC-AI.",
    related: { label: "Research", href: "/research#jrc-ai" },
  },
];

export const publicationGroups: {
  status: PublicationStatus;
  id: string;
  title: string;
  label: string;
}[] = [
  { status: "published", id: "proceedings", title: "Conference Proceedings", label: "Published" },
  { status: "under-review", id: "under-review", title: "Under Review", label: "Under review" },
  {
    status: "in-preparation",
    id: "in-preparation",
    title: "Manuscripts in Preparation",
    label: "In preparation",
  },
];

/** Plain-text citation, matching the CV formatting. */
export function citation(p: Publication): string {
  const authors =
    p.authors.length <= 2
      ? p.authors.join(" and ")
      : `${p.authors.slice(0, -1).join(", ")}, and ${p.authors[p.authors.length - 1]}`;
  return `${authors}, “${p.title},” ${p.venue}${p.award ? ` ${p.award}.` : ""}`;
}
