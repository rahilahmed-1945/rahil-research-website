import type { Metadata } from "next";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { CopyButton } from "@/components/CopyButton";
import { LinkedInIcon } from "@/components/icons";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Rahil Ahmed by email or LinkedIn.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        lead={
          <p>
            I welcome conversations about trustworthy AI, auditing AI agents, knowledge-graph reasoning and multimodal
            model evaluation, as well as research collaboration. Email is the best way to reach me.
          </p>
        }
      />
      <Container className="py-14">
        <div className="grid gap-px border border-line bg-line md:grid-cols-3">
          <div className="flex flex-col bg-bg p-7">
            <Mail className="h-5 w-5 text-faint" strokeWidth={1.5} aria-hidden />
            <p className="eyebrow mt-6">Email</p>
            <a href={`mailto:${profile.email}`} className="mt-2 break-all font-serif text-[1.25rem] text-fg hover:text-accent">
              {profile.email}
            </a>
            <div className="mt-auto flex items-center gap-5 pt-6">
              <a href={`mailto:${profile.email}`} className="font-mono text-[0.72rem] uppercase tracking-[0.06em] text-accent hover:underline">
                Write →
              </a>
              <CopyButton text={profile.email} label="Copy address" />
            </div>
          </div>
          <div className="flex flex-col bg-bg p-7">
            <LinkedInIcon className="h-5 w-5 text-faint" />
            <p className="eyebrow mt-6">LinkedIn</p>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 break-all font-serif text-[1.25rem] text-fg hover:text-accent"
            >
              in/{profile.linkedinHandle}
            </a>
            <div className="mt-auto pt-6">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[0.72rem] uppercase tracking-[0.06em] text-accent hover:underline"
              >
                View profile <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>
          </div>
          <div className="flex flex-col bg-bg p-7">
            <Download className="h-5 w-5 text-faint" strokeWidth={1.5} aria-hidden />
            <p className="eyebrow mt-6">CV</p>
            <p className="mt-2 font-serif text-[1.25rem] text-fg">Curriculum vitae (PDF)</p>
            <div className="mt-auto pt-6">
              <a
                href={profile.cv.href}
                download={profile.cv.filename}
                className="font-mono text-[0.72rem] uppercase tracking-[0.06em] text-accent hover:underline"
              >
                Download →
              </a>
            </div>
          </div>
        </div>
        <p className="mt-8 text-[0.9rem] text-muted">Based in {profile.location}.</p>
      </Container>
    </>
  );
}
