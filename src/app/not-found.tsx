import { ArrowLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-28">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-serif text-4xl text-fg">Page not found</h1>
      <p className="mt-4 max-w-md text-muted">The page you were looking for does not exist or has moved.</p>
      <div className="mt-8">
        <ArrowLink href="/">Back to the home page</ArrowLink>
      </div>
    </Container>
  );
}
