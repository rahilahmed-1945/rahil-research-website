/**
 * Public URL of the deployed site, used for canonical URLs, the sitemap and social metadata.
 * Set NEXT_PUBLIC_SITE_URL at build time (e.g. https://rahilahmed.com).
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** Research sections are primary; background, CV and contact are supporting. */
export const nav = [
  { href: "/research", label: "Research", primary: true },
  { href: "/publications", label: "Publications", primary: true },
  { href: "/projects", label: "Projects", primary: true },
  { href: "/background", label: "Background", primary: false },
  { href: "/cv", label: "CV", primary: false },
  { href: "/contact", label: "Contact", primary: false },
] as const;
