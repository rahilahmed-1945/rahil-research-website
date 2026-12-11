import Link from "next/link";
import { profile } from "@/content/profile";
import { nav } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-xl text-fg">{profile.name}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
            Trustworthy AI, AI-agent auditing, knowledge-graph reasoning and multimodal model evaluation.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-3">Site</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm md:grid-cols-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted transition-colors hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-3">Contact</p>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={`mailto:${profile.email}`} className="text-muted transition-colors hover:text-fg">
                {profile.email}
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors hover:text-fg"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.cv.href} download={profile.cv.filename} className="text-muted transition-colors hover:text-fg">
                Download CV (PDF)
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-5 pb-10 sm:px-8">
        <p className="font-mono text-[0.7rem] tracking-wide text-faint">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
