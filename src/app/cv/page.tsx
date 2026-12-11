import type { Metadata } from "next";
import Link from "next/link";
import { Download, ExternalLink } from "lucide-react";
import { profile } from "@/content/profile";
import { Button, Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "CV",
  description: "Curriculum vitae of Rahil Ahmed — download the PDF or preview it in the browser.",
  alternates: { canonical: "/cv" },
};

export default function CVPage() {
  return (
    <>
      <PageHeader
        eyebrow="Curriculum vitae"
        title="CV"
        lead={
          <p>
            A two-page summary of my research experience, publications and projects. The research itself is described in
            more depth on the <Link href="/research" className="link">Research</Link> and{" "}
            <Link href="/projects" className="link">Projects</Link> pages.
          </p>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Button
            href={profile.cv.href}
            download={profile.cv.filename}
            icon={<Download className="h-4 w-4" strokeWidth={1.8} aria-hidden />}
          >
            Download CV
          </Button>
          <Button
            href={profile.cv.href}
            variant="secondary"
            external
            icon={<ExternalLink className="h-4 w-4" strokeWidth={1.6} aria-hidden />}
          >
            Open in new tab
          </Button>
        </div>
        <p className="mt-3 font-mono text-[0.72rem] text-faint">
          PDF · {profile.cv.size} · 2 pages
        </p>
      </PageHeader>

      <Container className="py-12">
        <div className="hidden overflow-hidden rounded-[4px] border border-line bg-surface md:block">
          <iframe
            src={`${profile.cv.href}#view=FitH`}
            title="Preview of Rahil Ahmed’s CV (PDF)"
            className="h-[85vh] min-h-[640px] w-full"
            loading="lazy"
          />
        </div>
        <p className="mt-4 text-[0.9rem] text-muted md:hidden">
          The inline preview is available on larger screens. On mobile, use <span className="text-fg">Open in new tab</span> or{" "}
          <span className="text-fg">Download CV</span> above.
        </p>
        <p className="mt-4 hidden text-[0.85rem] text-faint md:block">
          If the preview does not load in your browser,{" "}
          <a href={profile.cv.href} target="_blank" rel="noopener noreferrer" className="link">
            open the PDF directly
          </a>
          .
        </p>
      </Container>
    </>
  );
}
