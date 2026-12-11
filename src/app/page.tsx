import Link from "next/link";
import { ArrowUpRight, Award, BookOpen, Download, FlaskConical, Layers, Mail } from "lucide-react";
import { profile, recent, researchQuestions } from "@/content/profile";
import { projects } from "@/content/projects";
import { jrcAi } from "@/content/research";
import { publicationGroups, publications } from "@/content/publications";
import { PublicationEntry } from "@/components/PublicationEntry";
import { LinkedInIcon } from "@/components/icons";
import { ArrowLink, Container, Section, Tag } from "@/components/ui";
import { siteUrl } from "@/lib/site";

const quickLinks = [
  { href: "/research", label: "Research", icon: FlaskConical },
  { href: "/publications", label: "Publications", icon: BookOpen },
  { href: "/projects", label: "Projects", icon: Layers },
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  jobTitle: "Undergraduate AI/ML Researcher",
  description: profile.description,
  sameAs: [profile.linkedin],
  knowsAbout: profile.interests,
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ---------- Hero: who I am as a researcher ---------- */}
      <div className="border-b border-line">
        <Container className="pb-16 pt-16 sm:pb-20 sm:pt-24">
          <p className="eyebrow rise">
            {profile.role} · {profile.location}
          </p>
          <h1 className="rise rise-1 mt-5 font-serif text-[3.2rem] leading-[0.98] tracking-[-0.025em] text-fg sm:text-[4.6rem]">
            {profile.name}
          </h1>
          <p className="rise rise-2 mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[1.02rem] text-muted">
            {profile.headline.split(" | ").map((part, i) => (
              <span key={part} className="flex items-center gap-3">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-line-strong" aria-hidden />}
                {part}
              </span>
            ))}
          </p>

          <p className="rise rise-2 mt-10 max-w-[46rem] font-serif text-[1.45rem] leading-[1.45] text-fg sm:text-[1.7rem]">
            {profile.statement}
          </p>

          <div className="rise rise-3 mt-10 grid gap-12 lg:grid-cols-[1fr_18rem]">
            <div className="max-w-[40rem] space-y-5 text-[1.03rem] leading-[1.75] text-fg/85">
              {profile.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <nav aria-label="Quick links" className="lg:border-l lg:border-line lg:pl-8">
              <p className="eyebrow mb-4">Explore</p>
              <ul className="divide-y divide-line border-y border-line">
                {quickLinks.map(({ href, label, icon: Icon }) => (
                  <li key={href}>
                    <Link href={href} className="group flex items-center gap-3 py-3 text-[0.95rem] text-fg transition-colors hover:text-accent">
                      <Icon className="h-4 w-4 text-faint group-hover:text-accent" strokeWidth={1.6} aria-hidden />
                      {label}
                      <span className="ml-auto text-faint transition-transform group-hover:translate-x-0.5" aria-hidden>→</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.85rem] text-muted">
                <li>
                  <Link href="/cv" className="inline-flex items-center gap-1.5 hover:text-accent">
                    <Download className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden />
                    CV
                  </Link>
                </li>
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent">
                    <LinkedInIcon className="h-3 w-3" />
                    LinkedIn
                    <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} aria-hidden />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 hover:text-accent">
                    <Mail className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden />
                    Email
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </Container>
      </div>

      {/* ---------- Current research ---------- */}
      <Section id="current" index="Now" title="Current research">
        <article className="border border-line bg-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <Tag tone="accent">Ongoing</Tag>
            <span className="font-mono text-[0.72rem] text-faint">{jrcAi.period}</span>
          </div>
          <h3 className="mt-4 font-serif text-[1.45rem] leading-snug text-fg">{jrcAi.title}</h3>
          <p className="mt-2 text-[0.93rem] text-muted">
            Research collaboration with {jrcAi.collaborator} · {jrcAi.institution}
          </p>
          <p className="mt-5 max-w-2xl leading-relaxed text-fg/90">
            Building on MMKC-Bench (AAAI 2026, oral), I reproduced and audited the benchmark’s InternVL3-8B baseline and
            ran preregistered, controlled interventions to test when vision-language models actually use documentary
            evidence — and when apparent gains come from their own memory instead.
          </p>
          <dl className="mt-7 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
            {jrcAi.figures.map((f) => (
              <div key={f.label} className="bg-surface p-4">
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-serif text-2xl text-fg">{f.value}</dd>
                <dd className="mt-1 text-[0.84rem] leading-snug text-muted">{f.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-[0.88rem] leading-relaxed text-muted">
            Ongoing: interpretation of a further audited experiment, a follow-up Qwen study and a preregistered next stage.
          </p>
          <div className="mt-6">
            <ArrowLink href="/research#jrc-ai">Methodology and findings</ArrowLink>
          </div>
        </article>
      </Section>

      {/* ---------- Research questions ---------- */}
      <Section id="questions" index="Focus" title="Questions I work on">
        <ol className="divide-y divide-line border-y border-line">
          {researchQuestions.map((q, i) => (
            <li key={q.question}>
              <Link href={q.href} className="group grid gap-2 py-6 sm:grid-cols-[2.5rem_1fr]">
                <span className="pt-1.5 font-mono text-[0.72rem] text-faint">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-serif text-[1.3rem] leading-snug text-fg transition-colors group-hover:text-accent">
                    {q.question}
                  </span>
                  <span className="mt-2 block max-w-2xl text-[0.95rem] leading-relaxed text-muted">{q.answer}</span>
                  <span className="mt-3 block font-mono text-[0.7rem] uppercase tracking-[0.06em] text-faint">
                    {q.work} →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-[0.92rem] leading-relaxed text-muted">
          <span className="text-fg">Broader interests: </span>
          {profile.interests.map((x, i) => (i ? x[0].toLowerCase() + x.slice(1) : x)).join("; ")}.
        </p>
        <div className="mt-5">
          <ArrowLink href="/research">All research areas</ArrowLink>
        </div>
      </Section>

      {/* ---------- Publications ---------- */}
      <Section id="publications" index="Papers" title="Publications">
        <div className="space-y-8">
          {publicationGroups.map((g) => (
            <div key={g.id}>
              <p className="eyebrow">{g.title}</p>
              <div className="mt-1 divide-y divide-line border-y border-line">
                {publications
                  .filter((p) => p.status === g.status)
                  .map((p) => (
                    <PublicationEntry key={p.id} pub={p} compact />
                  ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-7">
          <ArrowLink href="/publications">Publications page</ArrowLink>
        </div>
      </Section>

      {/* ---------- Projects ---------- */}
      <Section id="projects" index="Work" title="Research projects">
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {projects.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="group flex flex-col bg-bg p-6 transition-colors hover:bg-surface">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.06em] text-faint">{p.status}</p>
              <h3 className="mt-3 font-serif text-[1.45rem] text-fg transition-colors group-hover:text-accent">{p.title}</h3>
              <p className="mt-1 flex-1 text-[0.92rem] leading-relaxed text-muted">{p.tagline}</p>
              <p className="mt-5 border-t border-line pt-4">
                <span className="font-serif text-[1.2rem] text-fg">{p.highlights[0].value}</span>
                <span className="mt-0.5 block text-[0.8rem] leading-snug text-muted">{p.highlights[0].label}</span>
              </p>
            </Link>
          ))}
        </div>
        <div className="mt-7">
          <ArrowLink href="/projects">Architectures, methods and results</ArrowLink>
        </div>
      </Section>

      {/* ---------- Recognition & recent ---------- */}
      <Section id="recent" index="Log" title="Recent">
        <div className="mb-8 flex items-start gap-4 border border-award/30 bg-award-soft/50 p-5">
          <Award className="mt-0.5 h-5 w-5 shrink-0 text-award" strokeWidth={1.6} aria-hidden />
          <p className="text-[0.95rem] leading-relaxed text-fg">
            <span className="font-medium">Best Research Paper Award</span>, IEEE ICCMM 2026, for IncidentMind.{" "}
            <Link href="/publications#pub-1" className="link">
              Paper [1]
            </Link>
          </p>
        </div>
        <ol className="border-y border-line">
          {recent.map((r) => (
            <li key={r.text} className="grid gap-1 border-b border-line py-4 last:border-0 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
              <span className="pt-[3px] font-mono text-[0.75rem] text-faint">{r.when}</span>
              <Link href={r.href} className="text-[0.97rem] leading-relaxed text-fg transition-colors hover:text-accent">
                {r.text}
              </Link>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
