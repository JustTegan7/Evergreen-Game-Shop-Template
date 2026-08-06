import { Section } from "../../components/sections/Section";
import { siteConfig } from "../../lib/site-config";

// Placeholder only — have a real privacy policy reviewed/written per client
// before launch. This exists so the footer link isn't dead on day one.
export default function PrivacyPage() {
  return (
    <Section heading="Privacy Policy">
      <div className="prose mx-auto max-w-2xl text-sm text-[var(--color-foreground)]/70">
        <p>
          This is placeholder privacy policy copy for {siteConfig.businessName}. Replace with
          real, reviewed language before this site goes live.
        </p>
      </div>
    </Section>
  );
}
