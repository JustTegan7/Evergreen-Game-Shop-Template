import { ButtonLink } from "../components/ui/Button";
import { Container } from "../components/layout/Container";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center justify-center gap-4 py-32 text-center">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <p className="text-[var(--color-foreground)]/70">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <ButtonLink href="/">Back home</ButtonLink>
    </Container>
  );
}
