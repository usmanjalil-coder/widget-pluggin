import { buildMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/marketing/ContactForm";
import { brand } from "@/lib/brand";
import { CONTACT_EMAIL } from "@/config/constants";

export const metadata = buildMetadata({
  title: "AI Chatbot Support, Billing & Contact Details",
  description:
    `Contact Tellvira for AI chatbot support, billing or legal questions. Email ${CONTACT_EMAIL} or send our team a message through the website contact form.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Contact
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-foreground">Talk to the team</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Tell us about your website, your audience, and what you want the assistant to handle.
          </p>
          <div className="mt-6 space-y-3 text-sm text-foreground">
            <p>
              Billing:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary">
                {CONTACT_EMAIL}
              </a>
            </p>
            <p>
              Legal/privacy:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary">
                {CONTACT_EMAIL}
              </a>
            </p>
            <p>
              Support:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary">
                {CONTACT_EMAIL}
              </a>
            </p>
            <p>
              Website:{" "}
              <a href={`https://${brand.domain}`} className="text-primary">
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
