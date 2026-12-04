import { Rating, SimpleGrid } from "@mantine/core";
import { siteConfig } from "../../lib/site-config";
import { Section } from "./Section";
import { Card } from "../ui/Card";

/** Customer reviews, read from siteConfig.reviews. Hidden when empty. */
export function Reviews() {
  if (!siteConfig.reviews.length) return null;
  return (
    <Section id="reviews" eyebrow="Reviews" heading="What customers say">
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
        {siteConfig.reviews.map((r, i) => (
          <Card key={i}>
            <figure className="[overflow-wrap:anywhere]">
              <Rating value={5} readOnly color="var(--color-accent)" aria-label="5 out of 5 stars" />
              <blockquote className="mt-3 text-[var(--color-foreground)]/80">&ldquo;{r.quote}&rdquo;</blockquote>
              <figcaption className="mt-4 text-sm font-semibold">
                {r.name}
                {r.detail && <span className="font-normal text-[var(--color-foreground)]/60"> · {r.detail}</span>}
              </figcaption>
            </figure>
          </Card>
        ))}
      </SimpleGrid>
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
