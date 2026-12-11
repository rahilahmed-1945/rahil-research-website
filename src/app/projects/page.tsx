import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/content/projects";
import { PageHeader, Container, TechList } from "@/components/ui";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Research projects: IncidentMind, ARGUS, API Reliability Agent and ParallelEarthDAO — problem, architecture, methodology and results.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Research projects"
        lead={
          <p>
            Each project page covers the problem, motivation, architecture, methodology, implementation, evaluation and
            findings, with an architecture diagram drawn from the system as described in the corresponding work.
          </p>
        }
      />
      <Container className="py-6">
        <ol>
          {projects.map((p, i) => (
            <li key={p.slug} className="border-b border-line last:border-0">
              <Link href={`/projects/${p.slug}`} className="group grid gap-6 py-10 md:grid-cols-[13rem_1fr] md:gap-12">
                <div>
                  <p className="font-mono text-[0.72rem] text-faint">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-2 font-mono text-[0.72rem] uppercase tracking-[0.06em] text-muted">{p.role}</p>
                  <p className="mt-1 text-[0.85rem] text-faint">{p.status}</p>
                </div>
                <div>
                  <h2 className="font-serif text-[1.9rem] leading-tight tracking-tight text-fg transition-colors group-hover:text-accent">
                    {p.title}
                  </h2>
                  <p className="mt-1.5 text-[1rem] text-muted">{p.tagline}</p>
                  <p className="mt-4 max-w-2xl leading-[1.75] text-fg/85">{p.summary}</p>
                  <dl className="mt-6 grid max-w-2xl gap-px border border-line bg-line sm:grid-cols-3">
                    {p.highlights.map((h) => (
                      <div key={h.label} className="bg-bg p-3.5">
                        <dt className="sr-only">{h.label}</dt>
                        <dd className="font-serif text-[1.25rem] leading-tight text-fg">{h.value}</dd>
                        <dd className="mt-1 text-[0.78rem] leading-snug text-muted">{h.label}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-6">
                    <TechList items={p.technologies} />
                  </div>
                  <p className="mt-6 inline-flex items-center gap-1.5 text-[0.92rem] font-medium text-fg group-hover:text-accent">
                    Read the project <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </>
  );
}
