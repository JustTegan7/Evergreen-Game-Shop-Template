import { Hero } from "../components/sections/Hero";
import { Section } from "../components/sections/Section";
import { Card } from "../components/ui/Card";
import { ButtonLink } from "../components/ui/Button";
import { ContactForm } from "../components/ContactForm";
import { Reviews } from "../components/sections/Reviews";

// This page is the "basic front end" starting point — swap the copy,
// add/remove sections, but keep using Section/Hero/Card so every
// client build stays visually and structurally consistent.
export default function Home() {
  return (
    <>
      <Hero
        eyebrow="Serving [service area]"
        headline="Headline goes here"
        subhead="One or two sentences on what this business does and who it's for."
        actions={
          <>
            <ButtonLink href="#contact">Get a quote</ButtonLink>
            <ButtonLink href="#services" variant="secondary">
              See services
            </ButtonLink>
          </>
        }
      />

      <Section id="services" eyebrow="What we offer" heading="Services" description="Replace with real service copy.">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <h3 className="font-semibold">Service {i}</h3>
              <p className="mt-2 text-sm text-[var(--color-foreground)]/70">
                Short description of this service.
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Reviews />

      <Section id="about" eyebrow="About" heading="Why choose us">
        <p className="mx-auto max-w-2xl text-center text-[var(--color-foreground)]/70">
          Replace with the client&apos;s actual story, credentials, and differentiators.
        </p>
      </Section>

      <Section id="contact" eyebrow="Get in touch" heading="Contact us">
        <div className="mx-auto max-w-md">
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
