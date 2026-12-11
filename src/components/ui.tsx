import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-5xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function PageHeader({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="border-b border-line">
      <Container className="pb-12 pt-14 sm:pb-16 sm:pt-20">
        <p className="eyebrow rise">{eyebrow}</p>
        <h1 className="rise rise-1 mt-4 max-w-3xl font-serif text-[2.4rem] leading-[1.08] tracking-[-0.015em] text-fg sm:text-[3.1rem]">
          {title}
        </h1>
        {lead && (
          <div className="rise rise-2 mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-muted">{lead}</div>
        )}
        {children && <div className="rise rise-3 mt-8">{children}</div>}
      </Container>
    </div>
  );
}

/** Two-column section: sticky label on the left, content on the right (stacked on mobile). */
export function Section({
  id,
  index,
  title,
  children,
  className = "",
}: {
  id?: string;
  index?: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={`border-b border-line last:border-0 ${className}`}>
      <Container className="grid gap-6 py-14 sm:py-16 md:grid-cols-[13rem_1fr] md:gap-12">
        <div className="md:sticky md:top-24 md:self-start">
          {index && <p className="eyebrow mb-2">{index}</p>}
          <h2 id={id ? `${id}-title` : undefined} className="font-serif text-[1.6rem] leading-tight tracking-tight text-fg">
            {title}
          </h2>
        </div>
        <div className="min-w-0">{children}</div>
      </Container>
    </section>
  );
}

export function Tag({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "accent" | "award" | "muted" }) {
  const tones = {
    default: "border-line-strong text-muted",
    accent: "border-accent/40 bg-accent-soft text-accent",
    award: "border-award/40 bg-award-soft text-award",
    muted: "border-line text-faint",
  } as const;
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-[3px] border px-2 py-[3px] font-mono text-[0.68rem] uppercase tracking-[0.06em] ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function TechList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-2 gap-y-2" aria-label="Technologies">
      {items.map((t) => (
        <li key={t} className="rounded-[3px] bg-line/55 px-2 py-1 font-mono text-[0.72rem] text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  const external = href.startsWith("http") || href.startsWith("mailto:");
  const cls = `group inline-flex items-center gap-1.5 text-[0.92rem] font-medium text-fg transition-colors hover:text-accent ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.6} aria-hidden />
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.6} aria-hidden />
    </Link>
  );
}

export function Button({
  href,
  children,
  variant = "primary",
  icon,
  download,
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  icon?: ReactNode;
  download?: string;
  external?: boolean;
}) {
  const cls =
    variant === "primary"
      ? "bg-fg text-bg hover:bg-accent border-fg hover:border-accent"
      : "border-line-strong text-fg hover:border-fg bg-transparent";
  const props = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a
      href={href}
      download={download}
      {...props}
      className={`inline-flex items-center gap-2 rounded-[3px] border px-4 py-2.5 text-[0.9rem] font-medium transition-colors ${cls}`}
    >
      {icon}
      {children}
    </a>
  );
}
