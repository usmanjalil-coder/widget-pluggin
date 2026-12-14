import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import InstallExample from "@/components/marketing/InstallExample";
import { JsonLd } from "@/components/marketing/JsonLd";
import { MarketingAuthCta } from "@/components/marketing/MarketingAuth";
import { publishedPlatforms } from "@/content/platforms";
import { getMarketingPlans } from "@/lib/marketing-plans";
import { buildMetadata, faqSchema, softwareSchema } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedPlatforms.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const platform = publishedPlatforms.find((item) => item.slug === slug);

  if (!platform) return {};

  return buildMetadata({
    title: { absolute: platform.metaTitle },
    description: platform.metaDescription,
    path: `/${platform.slug}`,
  });
}

export default async function PlatformPage({ params }) {
  const { slug } = await params;
  const platform = publishedPlatforms.find((item) => item.slug === slug);

  if (!platform) notFound();

  const relatedPlatforms = platform.relatedSlugs
    .map((relatedSlug) => publishedPlatforms.find((item) => item.slug === relatedSlug))
    .filter(Boolean);
  const plans = await getMarketingPlans();
  const highlightIndex = platform.highlight
    ? platform.h1.indexOf(platform.highlight)
    : -1;
  const beforeHighlight =
    highlightIndex >= 0 ? platform.h1.slice(0, highlightIndex) : "";
  const afterHighlight =
    highlightIndex >= 0
      ? platform.h1.slice(highlightIndex + platform.highlight.length)
      : "";

  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <JsonLd data={faqSchema(platform.faq)} />
      <JsonLd data={softwareSchema(plans)} />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: `${platform.platform} chatbot`, path: `/${platform.slug}` },
        ]}
      />

      <header className="max-w-3xl">
        <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
          {highlightIndex >= 0 ? (
            <>
              {beforeHighlight}
              <span className="text-highlight">{platform.highlight}</span>
              {afterHighlight}
            </>
          ) : (
            platform.h1
          )}
        </h1>
        <p className="mt-6 text-base leading-[1.6] text-muted-foreground">{platform.intro}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <MarketingAuthCta
            loggedOutLabel="Start free"
            className="rounded-lg btn-primary-gradient px-5 py-3 text-sm font-semibold text-primary-foreground"
          />
          <Link
            href="/pricing"
            className="rounded-lg border border-border px-5 py-3 text-sm font-semibold"
          >
            See pricing
          </Link>
        </div>
      </header>

      <section className="mt-16" aria-labelledby="pain-points-heading">
        <h2 id="pain-points-heading" className="text-3xl font-semibold">
          {platform.painPointsHeading}
        </h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {platform.painPoints.map((point) => (
            <li key={point.title} className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h3 className="text-xl font-semibold sm:text-2xl">{point.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-muted-foreground">{point.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16" aria-labelledby="use-cases-heading">
        <h2 id="use-cases-heading" className="text-3xl font-semibold">
          {platform.useCasesHeading}
        </h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {platform.useCases.map((useCase) => (
            <li key={useCase.title} className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h3 className="text-xl font-semibold sm:text-2xl">{useCase.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-muted-foreground">{useCase.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16" aria-labelledby="how-it-works-heading">
        <h2 id="how-it-works-heading" className="text-3xl font-semibold">
          {platform.howItWorksHeading}
        </h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {platform.howItWorks.map((step, index) => (
            <li key={step.title} className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h3 className="text-xl font-semibold sm:text-2xl">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 max-w-3xl">
          <InstallExample />
        </div>
      </section>

      <section className="mt-16 grid gap-8 lg:grid-cols-2" aria-label="Chat example and setup guide">
        <div>
          <h2 className="text-3xl font-semibold">A sample conversation</h2>
          <div className="mt-6 space-y-3 rounded-xl border border-border bg-muted/30 p-5">
            {platform.sampleConversation.map((message, index) => (
              <div
                key={`${message.from}-${index}`}
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-[15px] leading-[1.6] ${
                  message.from === "visitor"
                    ? "ml-auto bg-primary text-primary-foreground"
                    : "bg-card text-foreground"
                }`}
              >
                {message.text}
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-semibold">Knowledge to add</h2>
          <ul className="mt-6 list-disc space-y-3 pl-5 text-[15px] leading-[1.6] text-muted-foreground">
            {platform.knowledgeChecklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <aside className="mt-12 rounded-xl border border-border bg-muted/30 p-6">
        <h2 className="text-3xl font-semibold">A note before you install</h2>
        <p className="mt-2 text-[15px] leading-[1.6] text-muted-foreground">{platform.safetyNote}</p>
      </aside>

      <section className="mt-16 max-w-4xl" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-3xl font-semibold">
          Frequently asked questions
        </h2>
        <div className="mt-8">
          <FaqAccordion items={platform.faq} />
        </div>
      </section>

      {relatedPlatforms.length > 0 && (
        <nav className="mt-16" aria-label="Related platform chatbot pages">
          <h2 className="text-3xl font-semibold">Chatbots for other platforms</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {relatedPlatforms.map((related) => (
              <li key={related.slug}>
                <Link
                  href={`/${related.slug}`}
                  className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-muted"
                >
                  {related.platform} chatbot
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <section className="mt-16 rounded-2xl bg-foreground px-6 py-10 text-center text-background sm:px-10">
        <h2 className="text-3xl font-semibold">Add Tellvira to your {platform.platform} site</h2>
        <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-[1.6] text-background/75">
          Set up your knowledge base, appearance, and allowed domains, then add the widget to your
          site.
        </p>
        <div className="mt-6 flex justify-center">
          <MarketingAuthCta
            loggedOutLabel="Start free"
            className="rounded-lg bg-background px-5 py-3 text-sm font-semibold text-foreground"
          />
        </div>
      </section>
    </main>
  );
}
