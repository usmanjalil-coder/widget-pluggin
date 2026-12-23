import Link from "next/link";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import MarketingPlans from "@/components/marketing/MarketingPlans";
import { buildMetadata, faqSchema } from "@/lib/seo";
import { billingFaq } from "@/content/faqs";
import { JsonLd } from "@/components/marketing/JsonLd";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import HeroBackground from "@/components/marketing/HeroBackground";

export const metadata = buildMetadata({
  title: { absolute: "Pricing – Free AI Chatbot Plan for Your Website | Tellvira" },
  description:
    "Start with a free AI chatbot for your website, upgrade when you grow. Simple plans, 30-day money-back guarantee.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <main>
      <JsonLd data={faqSchema(billingFaq)} />
      <header className="relative isolate overflow-hidden">
        <HeroBackground variant="subtle" />
        <div className="marketing-container marketing-section pb-10">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Pricing", path: "/pricing" },
            ]}
          />
          <div className="mx-auto max-w-2xl text-center">
            <p className="type-eyebrow text-muted-foreground">
              Pricing
            </p>
            <h1 className="type-page-h1 mt-3 text-foreground">
              Choose a plan that fits your traffic
            </h1>
            <p className="type-lead mt-4 text-muted-foreground">
              Simple tiers with a clear monthly cap and no hidden fees.
            </p>
          </div>
        </div>
      </header>
      <div className="marketing-container marketing-section pt-0">
        <section aria-labelledby="plans-heading">
          <h2 id="plans-heading" className="type-h2">
            Monthly plans
          </h2>
          <MarketingPlans compare />
          <p className="mt-6 text-center type-body-sm text-muted-foreground">
            See how businesses use Tellvira for{" "}
            <Link href="/solutions/real-estate" className="marketing-link font-medium">
              real estate inquiries
            </Link>
            ,{" "}
            <Link href="/solutions/restaurants" className="marketing-link font-medium">
              restaurant reservation requests
            </Link>
            , and{" "}
            <Link href="/solutions/dental-practices" className="marketing-link font-medium">
              dental website chat
            </Link>
            .
          </p>
        </section>
        <p className="mt-8 text-center type-body-sm text-muted-foreground">
          Review our{" "}
          <Link className="marketing-link font-medium underline-offset-4 hover:underline" href="/terms">
            Terms
          </Link>
          ,{" "}
          <Link
            className="marketing-link font-medium underline-offset-4 hover:underline"
            href="/privacy"
          >
            Privacy Notice
          </Link>
          , and{" "}
          <Link
            className="marketing-link font-medium underline-offset-4 hover:underline"
            href="/refunds"
          >
            Refund Policy
          </Link>
          .
        </p>
        <section className="mx-auto mt-20 max-w-4xl">
          <h2 className="type-h2 text-center text-foreground">
            Frequently asked questions
          </h2>
          <div className="mt-6">
            <FaqAccordion items={billingFaq} />
          </div>
        </section>
        <p className="mt-8 text-center type-body-sm text-muted-foreground">
          Need a custom setup for a larger site?{" "}
          <Link href="/contact" className="marketing-link font-medium">
            Contact us
          </Link>
        </p>
      </div>
    </main>
  );
}
