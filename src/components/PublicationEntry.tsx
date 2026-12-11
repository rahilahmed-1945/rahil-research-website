import Link from "next/link";
import { Award, ExternalLink } from "lucide-react";
import { citation, SELF, type Publication } from "@/content/publications";
import { CopyButton } from "./CopyButton";
import { Tag } from "./ui";

const statusTag = {
  published: { label: "Published", tone: "accent" },
  "under-review": { label: "Under review", tone: "default" },
  "in-preparation": { label: "In preparation", tone: "muted" },
} as const;

export function Authors({ authors }: { authors: string[] }) {
  return (
    <>
      {authors.map((a, i) => (
        <span key={a}>
          {a === SELF ? <span className="font-semibold text-fg">{a}</span> : a}
          {i < authors.length - 2 ? ", " : i === authors.length - 2 ? (authors.length > 2 ? ", and " : " and ") : ""}
        </span>
      ))}
    </>
  );
}

export function PublicationEntry({ pub, compact = false }: { pub: Publication; compact?: boolean }) {
  const s = statusTag[pub.status];
  return (
    <article id={`pub-${pub.id}`} className="group grid grid-cols-[2.25rem_1fr] gap-x-3 py-6 sm:grid-cols-[2.75rem_1fr]">
      <span className="pt-[3px] font-mono text-[0.8rem] text-faint">[{pub.id}]</span>
      <div className="min-w-0">
        <h3 className={`font-serif leading-snug text-fg ${compact ? "text-[1.12rem]" : "text-[1.22rem]"}`}>{pub.title}</h3>
        <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">
          <Authors authors={pub.authors} />
        </p>
        <p className="mt-1 text-[0.92rem] italic leading-relaxed text-muted">{pub.venue}</p>
        {pub.note && !compact && <p className="mt-1 text-[0.85rem] leading-relaxed text-faint">{pub.note}</p>}
        <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2.5">
          <Tag tone={s.tone}>{s.label}</Tag>
          {pub.award && (
            <Tag tone="award">
              <Award className="h-3 w-3" strokeWidth={2} aria-hidden />
              {pub.award}
            </Tag>
          )}
          {pub.links?.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[0.72rem] uppercase tracking-[0.06em] text-muted hover:text-accent"
            >
              {l.label}
              <ExternalLink className="h-3 w-3" aria-hidden />
            </a>
          ))}
          {pub.related && (
            <Link
              href={pub.related.href}
              className="font-mono text-[0.72rem] uppercase tracking-[0.06em] text-muted transition-colors hover:text-accent"
            >
              {pub.related.label} →
            </Link>
          )}
          {!compact && <CopyButton text={citation(pub)} label="Copy citation" />}
        </div>
      </div>
    </article>
  );
}
