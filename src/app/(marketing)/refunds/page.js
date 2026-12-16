import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { brand } from "@/lib/brand";
import { CONTACT_EMAIL } from "@/config/constants";

export const metadata = buildMetadata({
  title: "AI Chatbot Refund Policy & Cancellations",
  description:
    "Read Tellvira's AI chatbot refund policy and 30-day money-back guarantee for paid plans. Learn how to request a refund and cancel your monthly subscription.",
  path: "/refunds",
});

export default function RefundsPage() {
  return (
    <main className="marketing-container marketing-section">
      <div className="max-w-3xl">
        <p className="marketing-eyebrow marketing-link">Legal</p>
        <h1 className="marketing-h1 mt-3 text-foreground">Refund Policy</h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated: November 17, 2026</p>

        <div className="marketing-body mt-10 max-w-prose space-y-10 text-foreground">
        <section>
          <h2 className="marketing-h2">30-day money-back guarantee</h2>
          <p className="mt-3">
            If you are unhappy with a paid {brand.name} subscription, request a refund within 30
            calendar days of the date of each new paid subscription charge, including renewals. Tell
            us which charge you want refunded and the email used at checkout. Nothing
            here limits any refund or withdrawal rights you have under applicable law.
          </p>
        </section>
        <section>
          <h2 className="marketing-h2">How to request a refund</h2>
          <p className="mt-3">
            Creem is the Merchant of Record for paid purchases and processes refunds. Submit a
            request through Creem buyer support, use the support link in your receipt, or email{" "}
            <a className="marketing-link underline" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>{" "}
            and we will help route the request. For billing questions, email{" "}
            <a className="marketing-link underline" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
            .
          </p>
          <p className="mt-3">
            Approved refunds are issued by Creem to the original payment method where possible.
            Processing time depends on Creem and your payment provider. Creem&apos;s buyer refund
            policy also applies.
          </p>
        </section>
        <section>
          <h2 className="marketing-h2">Cancellation</h2>
          <p className="mt-3">
            You can cancel from the dashboard or the billing portal. Cancellation stops
            future renewals and takes effect at the end of the current paid period. Access continues
            until then. Canceling does not itself submit a refund request; please use one of the
            methods above if you want a refund. See the{" "}
            <Link className="marketing-link underline" href="/terms">
              Terms of Service
            </Link>{" "}
            for more about subscriptions.
          </p>
        </section>
        </div>
      </div>
    </main>
  );
}
