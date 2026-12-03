import Image from "next/image";
import { siteConfig } from "../../lib/site-config";
import { Section } from "./Section";

/** Photo grid from siteConfig.gallery. Shows labeled placeholder tiles until photos are added. */
export function Gallery() {
  const photos = siteConfig.gallery;
  const tile = "relative aspect-square overflow-hidden rounded-[min(var(--radius),16px)] bg-[var(--color-surface)]";
  return (
    <Section id="gallery" eyebrow="Gallery" heading="See for yourself">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
        {photos.length
          ? photos.map((p) => (
              <div key={p.src} className={tile}>
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
              </div>
            ))
          : Array.from({ length: 6 }, (_, i) => (
              <div
                key={i}
                className={`${tile} flex items-center justify-center border border-dashed border-[var(--color-border)] text-sm text-[var(--color-foreground)]/50`}
              >
                Photo {i + 1}
              </div>
            ))}
      </div>
    </Section>
  );
}
