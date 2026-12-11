import type { Metadata } from "next";
import Link from "next/link";
import { awards, education, leadership, professionalExperience, researchExperience, skills, type ExperienceItem } from "@/content/experience";
import { PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Background",
  description:
    "Research positions, honours, education, industry experience, leadership and technical skills of Rahil Ahmed.",
  alternates: { canonical: "/background" },
};

function Timeline({ items }: { items: ExperienceItem[] }) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {items.map((e) => (
        <li key={e.title + e.org} className="grid gap-1 py-6 sm:grid-cols-[1fr_auto] sm:gap-6">
          <div className="min-w-0">
            <h3 className="font-serif text-[1.25rem] leading-snug text-fg">{e.title}</h3>
            <p className="mt-1 text-[0.93rem] text-muted">{e.org}</p>
            {e.detail && <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-fg/85">{e.detail}</p>}
            {e.href && (
              <Link href={e.href} className="mt-3 inline-block font-mono text-[0.72rem] uppercase tracking-[0.05em] text-accent hover:underline">
                More →
              </Link>
            )}
          </div>
          <p className="order-first font-mono text-[0.75rem] text-faint sm:order-none sm:pt-1.5 sm:text-right">{e.period}</p>
        </li>
      ))}
    </ol>
  );
}

export default function BackgroundPage() {
  return (
    <>
      <PageHeader
        eyebrow="Background"
        title="Research positions, education and recognition"
        lead={
          <p>
            Supporting background to the research described on the{" "}
            <Link href="/research" className="link">Research</Link>,{" "}
            <Link href="/publications" className="link">Publications</Link> and{" "}
            <Link href="/projects" className="link">Projects</Link> pages.
          </p>
        }
      >
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.75rem] text-muted">
          {[
            ["#research-experience", "Research"],
            ["#awards", "Honours"],
            ["#education", "Education"],
            ["#industry", "Industry"],
            ["#leadership", "Leadership"],
            ["#skills", "Skills"],
          ].map(([href, label]) => (
            <li key={href}>
              <a href={href} className="hover:text-accent">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </PageHeader>

      <Section id="research-experience" index="01" title="Research experience">
        <Timeline items={researchExperience} />
      </Section>

      <Section id="awards" index="02" title="Honours">
        <div className="divide-y divide-line border-y border-line">
          {awards.map((group) => (
            <div key={group.category} className="grid gap-3 py-6 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <p className="pt-1 font-mono text-[0.72rem] uppercase tracking-[0.06em] text-faint">{group.category}</p>
              <ul className="space-y-3">
                {group.items.map((a) => (
                  <li key={a.name}>
                    {"href" in a && a.href ? (
                      <Link href={a.href} className="font-serif text-[1.15rem] text-fg hover:text-accent">
                        {a.name}
                      </Link>
                    ) : (
                      <span className="font-serif text-[1.15rem] text-fg">{a.name}</span>
                    )}
                    {"detail" in a && a.detail && <span className="block text-[0.9rem] text-muted sm:ml-2 sm:inline">{a.detail}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="education" index="03" title="Education">
        <ol className="divide-y divide-line border-y border-line">
          {education.map((e) => (
            <li key={e.degree} className="grid gap-1 py-6 sm:grid-cols-[1fr_auto] sm:gap-6">
              <div>
                <h3 className="font-serif text-[1.25rem] text-fg">{e.degree}</h3>
                <p className="mt-1 text-[0.93rem] text-muted">{e.institution}</p>
                <p className="mt-3 text-[0.93rem] text-fg/85">{e.detail}</p>
              </div>
              <p className="order-first font-mono text-[0.75rem] text-faint sm:order-none sm:pt-1.5 sm:text-right">{e.period}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="industry" index="04" title="Industry">
        <Timeline items={professionalExperience} />
      </Section>

      <Section id="leadership" index="05" title="Leadership">
        <Timeline items={leadership} />
      </Section>

      <Section id="skills" index="06" title="Technical skills">
        <dl className="divide-y divide-line border-y border-line">
          {skills.map((s) => (
            <div key={s.group} className="grid gap-2 py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
              <dt className="pt-0.5 text-[0.9rem] font-medium text-fg">{s.group}</dt>
              <dd className="text-[0.93rem] leading-relaxed text-muted">{s.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
