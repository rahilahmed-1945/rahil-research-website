import type { Metadata } from "next";
import { publicationGroups, publications } from "@/content/publications";
import { PublicationEntry } from "@/components/PublicationEntry";
import { PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Publications by Rahil Ahmed: IncidentMind (IEEE ICCMM 2026, Best Research Paper Award), papers under review and manuscripts in preparation.",
  alternates: { canonical: "/publications" },
};

export default function PublicationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Publications"
        title="Papers and manuscripts"
        lead={
          <p>
            Listed by status. Papers under review and manuscripts in preparation are shown as such and have not been
            accepted. Publisher links will be added here once they are available.
          </p>
        }
      >
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.75rem] text-muted">
          {publicationGroups.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`} className="hover:text-accent">
                {g.title} ({publications.filter((p) => p.status === g.status).length})
              </a>
            </li>
          ))}
        </ul>
      </PageHeader>

      {publicationGroups.map((g, i) => (
        <Section key={g.id} id={g.id} index={String(i + 1).padStart(2, "0")} title={g.title}>
          <div className="divide-y divide-line border-y border-line">
            {publications
              .filter((p) => p.status === g.status)
              .map((p) => (
                <PublicationEntry key={p.id} pub={p} />
              ))}
          </div>
        </Section>
      ))}
    </>
  );
}
