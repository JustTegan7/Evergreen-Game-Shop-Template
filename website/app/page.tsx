import { Fragment, ReactNode } from "react";
import { Hero } from "../components/sections/Hero";
import { Section } from "../components/sections/Section";
import { ButtonLink } from "../components/ui/Button";
import { ContactForm } from "../components/ContactForm";
import { Reviews } from "../components/sections/Reviews";
import { Services } from "../components/sections/Services";
import { Gallery } from "../components/sections/Gallery";
import { BeforeAfter } from "../components/sections/BeforeAfter";
import { Faq } from "../components/sections/Faq";
import { About } from "../components/sections/About";
import { ServiceAreaMap } from "../components/sections/ServiceAreaMap";
import { Booking } from "../components/sections/Booking";
import { siteConfig } from "../lib/site-config";
import { content } from "../lib/content";
import type { SectionKey } from "../lib/presets/types";

// The homepage is assembled from the business-type preset's section order
// (override with siteConfig.content.sections). To add a one-off section for
// a client, build it from components/sections/Section and add a key here.
const sections: Record<SectionKey, () => ReactNode> = {
  services: () => <Services />,
  gallery: () => <Gallery />,
  beforeAfter: () => <BeforeAfter />,
  reviews: () => <Reviews />,
  booking: () => <Booking />,
  faq: () => <Faq />,
  about: () => <About />,
  map: () => <ServiceAreaMap />,
  contact: () => (
    <Section id="contact" eyebrow="Get in touch" heading="Contact us">
      <div className="mx-auto max-w-xl">
        <ContactForm
          services={content.services.items.map((s) => s.name)}
          phone={siteConfig.phone}
          email={siteConfig.email}
        />
      </div>
    </Section>
  ),
};

export default function Home() {
  const secondary = content.sections.find((k) => k === "services" && content.cta.href !== "#services")
    ? { href: "#services", label: `See ${content.services.heading.toLowerCase()}` }
    : content.cta.href !== "#contact"
      ? { href: "#contact", label: "Contact us" }
      : null;

  return (
    <>
      <Hero
        eyebrow={content.hero.eyebrow}
        headline={content.hero.headline}
        subhead={content.hero.subhead}
        actions={
          <>
            <ButtonLink href={content.cta.href}>{content.cta.label}</ButtonLink>
            {secondary && (
              <ButtonLink href={secondary.href} variant="secondary">
                {secondary.label}
              </ButtonLink>
            )}
          </>
        }
      />
      {content.sections.map((key) => (
        <Fragment key={key}>{sections[key]()}</Fragment>
      ))}
    </>
  );
}
