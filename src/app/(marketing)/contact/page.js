import { buildMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/marketing/ContactForm";
import { brand } from "@/lib/brand";
import { CONTACT_EMAIL } from "@/config/constants";
import HeroBackground from "@/components/marketing/HeroBackground";

export const metadata = buildMetadata({
  title: "AI Chatbot Support, Billing & Contact Details",
  description:
    `Contact Tellvira for AI chatbot support, billing or legal questions. Email ${CONTACT_EMAIL} or send our team a message through the website contact form.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="relative isolate overflow-hidden">
      <HeroBackground variant="subtle" />
      <div className="marketing-container marketing-section grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="marketing-eyebrow text-muted-foreground">
            Contact
          </p>
          <h1 className="marketing-h1 mt-3 text-foreground">Talk to the team</h1>
          <p className="marketing-lead mt-4 text-muted-foreground">
            Tell us about your website, your audience, and what you want the assistant to handle.
          </p>
          <div className="marketing-body mt-6 space-y-3 text-foreground">
            <p>
              Billing:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="marketing-link">
                {CONTACT_EMAIL}
              </a>
            </p>
            <p>
              Legal/privacy:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="marketing-link">
                {CONTACT_EMAIL}
              </a>
            </p>
            <p>
              Support:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="marketing-link">
                {CONTACT_EMAIL}
              </a>
            </p>
            <p>
              Website:{" "}
              <a href={`https://${brand.domain}`} className="marketing-link">
                {brand.domain}
              </a>
            </p>
          </div>
        </div>

        <ContactForm />
      </div>
    </main>
  );
}
