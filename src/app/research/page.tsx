import type { Metadata } from "next";
import Link from "next/link";
import { currentDirections, earlierWork, jrcAi, methods, researchAreas } from "@/content/research";
import { profile } from "@/content/profile";
import { publications } from "@/content/publications";
import { PublicationEntry } from "@/components/PublicationEntry";
import { PageHeader, Section, Tag } from "@/components/ui";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research areas: trustworthy ML, AI-agent auditing and oversight, knowledge graphs, vision-language models, counterfactual decision support and reliable adaptive systems — including the JRC-AI collaboration on multimodal knowledge conflicts.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  const manuscripts = publications.filter((p) => jrcAi.manuscripts.includes(p.id));

  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Checking what AI systems propose before relying on it"
        lead={
          <p>
            My work spans auditing, reasoning and evaluation. Across these areas the common thread is verification:
            treating model outputs, agent actions and even benchmark scores as claims to be tested, and building systems
            that make their evidence and uncertainty explicit.
          </p>
        }
      />

      <Section id="interests" index="01" title="Research interests">
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {profile.interests.map((interest, i) => (
            <li key={interest} className="flex gap-4 border-b border-line py-3.5 text-[0.98rem] text-fg">
              <span className="w-6 shrink-0 pt-[3px] font-mono text-[0.7rem] text-faint">{String(i + 1).padStart(2, "0")}</span>
              {interest}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="areas" index="02" title="Research areas">
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {researchAreas.map((area, i) => (
            <article key={area.id} id={area.id} className="flex flex-col bg-bg p-6 sm:p-7">
              <p className="font-mono text-[0.7rem] text-faint">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-serif text-[1.3rem] leading-snug text-fg">{area.title}</h3>
              <p className="mt-3 flex-1 text-[0.93rem] leading-relaxed text-muted">{area.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5" aria-label="Related work">
                {area.work.map((w) => (
                  <li key={w.label}>
                    <Link href={w.href} className="font-mono text-[0.72rem] uppercase tracking-[0.05em] text-accent hover:underline">
                      {w.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section id="jrc-ai" index="03" title="Research collaboration">
        <div className="flex flex-wrap items-center gap-3">
          <Tag tone="accent">Ongoing</Tag>
          <span className="font-mono text-[0.75rem] text-faint">{jrcAi.period}</span>
        </div>
        <h3 className="mt-4 max-w-2xl font-serif text-[1.6rem] leading-snug text-fg">{jrcAi.title}</h3>
        <p className="mt-3 text-[0.95rem] text-muted">
          {jrcAi.institution} · with {jrcAi.collaborator}
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_15rem]">
          <div className="space-y-4 leading-[1.75] text-fg/90">
            <p>{jrcAi.context}</p>
            <p>
              <span className="text-muted">Guiding question. </span>
              {jrcAi.question}
            </p>
          </div>
          <dl className="grid content-start gap-px border border-line bg-line">
            {jrcAi.figures.map((f) => (
              <div key={f.label} className="bg-surface px-4 py-3.5">
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-serif text-[1.45rem] leading-none text-fg">{f.value}</dd>
                <dd className="mt-1.5 text-[0.8rem] leading-snug text-muted">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ol className="mt-12 border-l border-line-strong">
          {jrcAi.stages.map((s, i) => (
            <li key={s.key} className="relative pb-10 pl-8 last:pb-0">
              <span
                aria-hidden
                className={`absolute -left-[5px] top-[7px] h-[9px] w-[9px] rounded-full border ${
                  s.status === "Completed" ? "border-fg bg-fg" : "border-accent bg-bg"
                }`}
              />
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[0.72rem] text-faint">Stage {i + 1}</span>
                <Tag tone={s.status === "Completed" ? "default" : "accent"}>{s.status}</Tag>
              </div>
              <h4 className="mt-2 font-serif text-[1.25rem] text-fg">{s.label}</h4>
              <p className="mt-2 max-w-2xl text-[0.95rem] leading-[1.75] text-muted">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <p className="eyebrow mb-1">Manuscripts in preparation from this work</p>
          <div className="divide-y divide-line border-b border-line">
            {manuscripts.map((p) => (
              <PublicationEntry key={p.id} pub={p} compact />
            ))}
          </div>
        </div>
      </Section>

      <Section id="directions" index="04" title="Current directions">
        <ul className="divide-y divide-line border-y border-line">
          {currentDirections.map((d) => (
            <li key={d.title}>
              <Link href={d.href} className="group grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:gap-6">
                <span>
                  <span className="block font-serif text-[1.2rem] text-fg transition-colors group-hover:text-accent">{d.title}</span>
                  <span className="mt-1.5 block max-w-2xl text-[0.93rem] leading-relaxed text-muted">{d.body}</span>
                </span>
                <span className="order-first font-mono text-[0.7rem] uppercase tracking-[0.05em] text-faint sm:order-none sm:pt-1.5 sm:text-right">
                  {d.status}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="earlier-work" index="05" title="Earlier work">
        <h3 className="font-serif text-[1.3rem] text-fg">{earlierWork.title}</h3>
        <p className="mt-1 font-mono text-[0.75rem] text-faint">{earlierWork.context}</p>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">{earlierWork.detail}</p>
        <p className="mt-6 max-w-2xl leading-relaxed text-muted">
          Systems-oriented research — IncidentMind, ARGUS and the retry-control study — is described in detail on the{" "}
          <Link href="/projects" className="link">
            projects
          </Link>{" "}
          page.
        </p>
      </Section>

      <Section id="methods" index="06" title="How I work">
        <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {methods.map((m) => (
            <li key={m.title} className="border-t border-line pt-4">
              <h3 className="text-[0.98rem] font-medium text-fg">{m.title}</h3>
              <p className="mt-1.5 text-[0.92rem] leading-relaxed text-muted">{m.body}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
