import { Section } from "../../components/sections/Section";
import { siteConfig } from "../../lib/site-config";

// Placeholder only — have real terms reviewed/written per client before launch.
export default function TermsPage() {
  return (
    <Section heading="Terms of Service">
      <div className="prose mx-auto max-w-2xl text-sm text-[var(--color-foreground)]/70">
        <p>
          This is placeholder terms-of-service copy for {siteConfig.businessName}. Replace with
          real, reviewed language before this site goes live.
        </p>
      </div>
    </Section>
  );
}
