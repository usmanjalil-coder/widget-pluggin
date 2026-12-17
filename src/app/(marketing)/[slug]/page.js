import { platformDescriptions } from "@/content/sectionDescriptions";
import HeroBackground from "@/components/marketing/HeroBackground";
import { Section, SectionHeader } from "@/components/marketing/Section";
import SampleConversation from "@/components/marketing/SampleConversation";
import homeStyles from "@/app/(marketing)/Home.module.css";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import InstallExample from "@/components/marketing/InstallExample";
import { JsonLd } from "@/components/marketing/JsonLd";
import { MarketingAuthCta } from "@/components/marketing/MarketingAuth";
import { publishedPlatforms } from "@/content/platforms";
import { getMarketingPlans } from "@/lib/marketing-plans";
import { buildMetadata, faqSchema, SITE_URL, softwareSchema } from "@/lib/seo";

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

  const descriptions = platformDescriptions(platform.platform);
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
    <main className="marketing-detail">
      <JsonLd data={faqSchema(platform.faq)} />
      <JsonLd data={softwareSchema(plans)} />

      <Section className="relative isolate overflow-hidden" background={<HeroBackground variant="subtle" />}>
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: `${platform.platform} chatbot`, path: `/${platform.slug}` },
          ]}
        />

        <header className="max-w-3xl">
          <h1 className="type-page-h1 text-foreground">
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
          <p className="type-lead mt-3 max-w-prose text-muted-foreground">{platform.intro}</p>
          <div className="marketing-cta mt-6">
            <MarketingAuthCta variant="primary" size="lg" loggedOutLabel="Start free" />
            <Button asChild variant="secondary" size="lg">
              <Link href="/pricing">See pricing</Link>
            </Button>
          </div>
        </header>
      </Section>

      <Section aria-labelledby="pain-points-heading">
        <SectionHeader
          align="left"
          id="pain-points-heading"
          title={platform.painPointsHeading}
          description={descriptions.questions}
        />
        <ul className="mt-6 grid gap-5 md:grid-cols-3">
          {platform.painPoints.map((point) => (
            <li key={point.title} className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h3 className="type-card-title">{point.title}</h3>
              <p className="type-body mt-3 text-muted-foreground">{point.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="use-cases-heading">
        <SectionHeader
          align="left"
          id="use-cases-heading"
          title={platform.useCasesHeading}
          description={descriptions.uses}
        />
        <ul className="mt-6 grid gap-5 md:grid-cols-3">
          {platform.useCases.map((useCase) => (
            <li key={useCase.title} className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h3 className="type-card-title">{useCase.title}</h3>
              <p className="type-body mt-3 text-muted-foreground">{useCase.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="how-it-works-heading">
        <SectionHeader
          align="left"
          id="how-it-works-heading"
          title={platform.howItWorksHeading}
          description={descriptions.steps}
        />
        <ol className="mt-6 grid gap-5 md:grid-cols-3">
          {platform.howItWorks.map((step, index) => (
            <li key={step.title} className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h3 className="type-card-title">
                {index + 1}. {step.title}
              </h3>
              <p className="type-body mt-3 text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6">
          <InstallExample className="p-5" scriptUrl={new URL("/widget.js", process.env.NEXT_PUBLIC_SITE_URL || SITE_URL).href} />
        </div>
      </Section>

      <Section aria-label="Chat example and setup guide" innerClassName="grid gap-5 lg:grid-cols-2">
        <div>
          <SectionHeader
            align="left"
            title="A sample conversation"
            description={descriptions.example}
          />
          <SampleConversation messages={platform.sampleConversation} />
        </div>
        <div>
          <SectionHeader
            align="left"
            title="Knowledge to add"
            description={descriptions.knowledge}
          />
          <ul className="type-body mt-6 list-disc space-y-3 pl-5 text-muted-foreground">
            {platform.knowledgeChecklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <aside className="rounded-xl border border-border bg-muted/30 p-6">
          <h2 className="type-h2">A note before you install</h2>
          <p className="type-body mt-3 text-muted-foreground">{platform.safetyNote}</p>
        </aside>
      </Section>

      <Section aria-labelledby="faq-heading">
        <div>
          <SectionHeader
            align="left"
            id="faq-heading"
            title="Frequently asked questions"
            description={descriptions.faq}
          />
          <div className="mt-6">
            <FaqAccordion items={platform.faq} />
          </div>
        </div>
      </Section>

      {relatedPlatforms.length > 0 && (
        <Section as="nav" aria-label="Related platform chatbot pages">
          <SectionHeader
            align="left"
            title="Chatbots for other platforms"
            description={descriptions.related}
          />
          <ul className="mt-6 flex flex-wrap gap-3">
            {relatedPlatforms.map((related) => (
              <li key={related.slug}>
                <Link className="type-body-sm inline-flex items-center rounded-xl border border-border bg-card px-4 py-2 text-foreground hover:border-primary hover:bg-muted" href={`/${related.slug}`}>{related.platform} chatbot</Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section>
        <div className={homeStyles.final}>
          <div className="text-center">
            <h2 className="type-h2">Add Tellvira to your {platform.platform} site</h2>
            <p className="type-body mx-auto mt-3 max-w-2xl text-muted-foreground">
              Set up your knowledge base, appearance, and allowed domains, then add the widget to your
              site.
            </p>
            <div className="marketing-cta mt-6 justify-center">
              <MarketingAuthCta variant="primary" size="lg" loggedOutLabel="Start free" />
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
