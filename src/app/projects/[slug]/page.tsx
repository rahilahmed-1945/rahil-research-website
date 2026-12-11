import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { publications } from "@/content/publications";
import { ProjectDiagram } from "@/components/diagrams/ProjectDiagram";
import { PublicationEntry } from "@/components/PublicationEntry";
import { Container, Tag, TechList } from "@/components/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.title} — ${p.tagline}`,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.title} — ${p.tagline}`, description: p.summary, url: `/projects/${p.slug}` },
  };
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const prev = projects[idx - 1];
  const next = projects[idx + 1];
  const pubs = publications.filter((p) => project.publications.includes(p.id));
  const archAt = project.sections.findIndex((s) => s.id === "architecture");
  const archIndex = archAt >= 0 ? archAt : 0;
  const toc = [
    ...project.sections.map((s) => ({ id: s.id, title: s.title })),
    { id: "technologies", title: "Technologies" },
    ...(pubs.length ? [{ id: "papers", title: "Related papers" }] : []),
  ];

  return (
    <article>
      {/* Header */}
      <div className="border-b border-line">
        <Container className="pb-12 pt-12 sm:pb-14 sm:pt-16">
          <nav aria-label="Breadcrumb" className="rise font-mono text-[0.72rem] text-faint">
            <Link href="/projects" className="hover:text-accent">
              Projects
            </Link>{" "}
            / <span className="text-muted">{project.title}</span>
          </nav>
          <h1 className="rise rise-1 mt-5 font-serif text-[2.6rem] leading-[1.04] tracking-[-0.02em] text-fg sm:text-[3.4rem]">
            {project.title}
          </h1>
          <p className="rise rise-2 mt-3 max-w-2xl text-[1.12rem] text-muted">{project.tagline}</p>
          {project.formalTitle && (
            <p className="rise rise-2 mt-4 max-w-3xl font-serif text-[1.05rem] italic leading-relaxed text-fg/80">
              “{project.formalTitle}”
            </p>
          )}
          <div className="rise rise-3 mt-6 flex flex-wrap gap-2.5">
            <Tag>{project.role}</Tag>
            <Tag tone={project.status.includes("Award") ? "award" : "accent"}>{project.status}</Tag>
          </div>
          <p className="rise rise-3 mt-8 max-w-3xl text-[1.05rem] leading-[1.75] text-fg/90">{project.summary}</p>
          <dl className="rise rise-4 mt-8 grid max-w-3xl gap-px border border-line bg-line sm:grid-cols-3">
            {project.highlights.map((h) => (
              <div key={h.label} className="bg-surface p-4">
                <dt className="sr-only">{h.label}</dt>
                <dd className="font-serif text-[1.4rem] leading-tight text-fg">{h.value}</dd>
                <dd className="mt-1 text-[0.8rem] leading-snug text-muted">{h.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      {/* Body */}
      <Container className="grid gap-12 py-14 lg:grid-cols-[11rem_1fr] lg:gap-14">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-24">
            <p className="eyebrow mb-3">On this page</p>
            <ul className="space-y-2 border-l border-line text-[0.85rem]">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="-ml-px block border-l border-transparent pl-3 text-muted transition-colors hover:border-fg hover:text-fg">
                    {t.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="min-w-0 max-w-3xl">
          {project.sections.map((s, i) => (
            <section key={s.id} id={s.id} className="mb-12 scroll-mt-24">
              <h2 className="flex items-baseline gap-3 font-serif text-[1.55rem] tracking-tight text-fg">
                <span className="font-mono text-[0.72rem] text-faint">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              {s.paragraphs?.map((para) => (
                <p key={para} className="mt-4 leading-[1.8] text-fg/88">
                  {para}
                </p>
              ))}
              {s.bullets && (
                <ul className="mt-4 space-y-3">
                  {s.bullets.map((b) => (
                    <li key={b} className="relative pl-5 leading-[1.75] text-fg/88">
                      <span aria-hidden className="absolute left-0 top-[0.78em] h-px w-2.5 bg-faint" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              {i === archIndex && (
                <div className="mt-8">
                  <ProjectDiagram kind={project.diagram.key} caption={project.diagram.caption} />
                </div>
              )}
            </section>
          ))}

          <section id="technologies" className="mb-12 scroll-mt-24">
            <h2 className="font-serif text-[1.55rem] tracking-tight text-fg">Technologies</h2>
            <div className="mt-4">
              <TechList items={project.technologies} />
            </div>
          </section>

          {pubs.length > 0 && (
            <section id="papers" className="mb-4 scroll-mt-24">
              <h2 className="font-serif text-[1.55rem] tracking-tight text-fg">Related papers</h2>
              <div className="mt-2 divide-y divide-line border-y border-line">
                {pubs.map((p) => (
                  <PublicationEntry key={p.id} pub={p} compact />
                ))}
              </div>
            </section>
          )}
        </div>
      </Container>

      {/* Prev / next */}
      <Container>
        <nav aria-label="More projects" className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {prev ? (
            <Link href={`/projects/${prev.slug}`} className="group bg-bg p-6 transition-colors hover:bg-surface">
              <p className="eyebrow">← Previous</p>
              <p className="mt-2 font-serif text-xl text-fg group-hover:text-accent">{prev.title}</p>
            </Link>
          ) : (
            <Link href="/projects" className="group bg-bg p-6 transition-colors hover:bg-surface">
              <p className="eyebrow">← Back</p>
              <p className="mt-2 font-serif text-xl text-fg group-hover:text-accent">All projects</p>
            </Link>
          )}
          {next ? (
            <Link href={`/projects/${next.slug}`} className="group bg-bg p-6 text-right transition-colors hover:bg-surface">
              <p className="eyebrow">Next →</p>
              <p className="mt-2 font-serif text-xl text-fg group-hover:text-accent">{next.title}</p>
            </Link>
          ) : (
            <Link href="/projects" className="group bg-bg p-6 text-right transition-colors hover:bg-surface">
              <p className="eyebrow">Back →</p>
              <p className="mt-2 font-serif text-xl text-fg group-hover:text-accent">All projects</p>
            </Link>
          )}
        </nav>
      </Container>
    </article>
  );
}
