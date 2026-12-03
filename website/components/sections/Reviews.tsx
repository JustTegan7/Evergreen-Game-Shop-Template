import { siteConfig } from "../../lib/site-config";
import { Section } from "./Section";
import { Card } from "../ui/Card";

/** Customer reviews, read from siteConfig.reviews. Hidden when empty. */
export function Reviews() {
  if (!siteConfig.reviews.length) return null;
  return (
    <Section id="reviews" eyebrow="Reviews" heading="What customers say">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {siteConfig.reviews.map((r, i) => (
          <Card key={i}>
            <figure className="[overflow-wrap:anywhere]">
              <p aria-hidden="true" className="text-[var(--color-accent)]">
                ★★★★★
              </p>
              <blockquote className="mt-3 text-[var(--color-foreground)]/80">&ldquo;{r.quote}&rdquo;</blockquote>
              <figcaption className="mt-4 text-sm font-semibold">
                {r.name}
                {r.detail && <span className="font-normal text-[var(--color-foreground)]/60"> · {r.detail}</span>}
              </figcaption>
            </figure>
          </Card>
        ))}
      </div>
      {siteConfig.googleReviewsUrl && (
        <p className="mt-8 text-center text-sm">
          <a href={siteConfig.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="underline">
            Read more reviews on Google
          </a>
        </p>
      )}
    </Section>
  );
}
