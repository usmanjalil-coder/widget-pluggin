import { nicheDescriptions } from "@/content/sectionDescriptions";
import { Section, SectionHeader } from "@/components/marketing/Section";
import SampleConversation from "@/components/marketing/SampleConversation";
import homeStyles from "@/app/(marketing)/Home.module.css";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Info } from "lucide-react";
import { notFound } from "next/navigation";
import { MarketingAuthCta } from "@/components/marketing/MarketingAuth";
import { publishedNiches as niches } from "@/content/niches";
import { buildMetadata, faqSchema } from "@/lib/seo";
import { JsonLd } from "@/components/marketing/JsonLd";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import HeroBackground from "@/components/marketing/HeroBackground";

export const dynamicParams = false;

export function generateStaticParams() {
  return niches.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const niche = niches.find((item) => item.slug === slug);
  if (!niche) notFound();
  return buildMetadata({
    title: { absolute: niche.metaTitle },
    description: niche.metaDescription,
    path: `/solutions/${slug}`,
  });
}

export default async function NichePage({ params }) {
  const { slug } = await params;
  const niche = niches.find((item) => item.slug === slug);
  if (!niche) notFound();

  const highlightIndex = niche.highlight ? niche.h1.indexOf(niche.highlight) : -1;

  const related = niche.relatedSlugs
    .map((relatedSlug) => niches.find((item) => item.slug === relatedSlug))
    .filter(Boolean);

  return (
    <main className="marketing-detail">
      <JsonLd data={faqSchema(niche.faq)} />
      <Section className="relative isolate overflow-hidden" background={<HeroBackground variant="subtle" />}>
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Solutions", path: "/solutions" },
            { name: niche.name, path: `/solutions/${niche.slug}` },
          ]}
        />
        <div className="max-w-3xl">
          <p className="type-eyebrow marketing-link">
            {niche.name}
          </p>
          <h1 className="type-page-h1 mt-4 text-foreground">
            {highlightIndex === -1 ? (
              niche.h1
            ) : (
              <>
                {niche.h1.slice(0, highlightIndex)}<span className="text-highlight">{niche.highlight}</span>{niche.h1.slice(highlightIndex + niche.highlight.length)}
              </>
            )}
          </h1>
          <p className="type-lead mt-3 max-w-prose text-muted-foreground">{niche.intro}</p>
          <div className="marketing-cta mt-6">
            <MarketingAuthCta variant="primary" size="lg" loggedOutLabel="Start free" />
            <Button asChild variant="secondary" size="lg">
              <Link href="/pricing">See pricing</Link>
            </Button>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader
          align="left"
          title={niche.painPointsHeading || "Questions this helps with"}
          description={nicheDescriptions.questions}
        />
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {niche.painPoints.map((point) => (
            <article
              key={point.title}
              className="rounded-xl border border-border bg-card p-6 shadow-sm transition-colors duration-150 hover:border-primary/50"
            >
              <h3 className="type-card-title text-foreground">{point.title}</h3>
              <p className="type-body mt-3 text-muted-foreground">{point.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader
          align="left"
          title={niche.useCasesHeading || "What your assistant can handle"}
          description={nicheDescriptions.uses}
        />
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {niche.useCases.map((useCase) => (
            <article
              key={useCase.title}
              className="rounded-xl border border-border bg-card p-6 shadow-sm transition-colors duration-150 hover:border-primary/50"
            >
              <h3 className="type-card-title text-foreground">{useCase.title}</h3>
              <p className="type-body mt-3 text-muted-foreground">{useCase.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader
          align="left"
          title={niche.howItWorksHeading || "Set up and install"}
          description={nicheDescriptions.steps}
        />
        <ol className="mt-6 grid gap-5 md:grid-cols-3">
          {niche.howItWorks.map((step, index) => (
            <li
              key={step.title}
              className="rounded-xl border border-border bg-card p-6 shadow-sm"
            >
              <span className="inline-flex size-7 items-center justify-center rounded-full border border-primary/30 bg-accent-soft type-body-sm font-semibold text-highlight" aria-label={`Step ${index + 1}`}>{index + 1}</span>
              <h3 className="type-card-title mt-3 text-foreground">{step.title}</h3>
              <p className="type-body mt-3 text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {niche.sampleConversation?.length > 0 && (
        <Section>
          <div className="max-w-2xl">
            <SectionHeader
              align="left"
              title={niche.exampleHeading || "Sample conversation"}
              description={nicheDescriptions.example}
            />
            <SampleConversation messages={niche.sampleConversation} showLabels />
          </div>
        </Section>
      )}

      {niche.sections?.map((section) => (
        <Section key={section.heading}>
          <div className="max-w-2xl">
            <h2 className="type-h2 text-foreground">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="type-body mt-6 text-muted-foreground">{paragraph}</p>
            ))}
            {section.bullets?.length > 0 && (
              <ul className="type-body mt-6 list-disc space-y-2 pl-6 text-muted-foreground">
                {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            )}
          </div>
        </Section>
      ))}

      {niche.knowledgeChecklist?.length > 0 && (
        <Section>
          <div className="max-w-2xl">
            <SectionHeader
              align="left"
              title="What to add to your knowledge base"
              description={nicheDescriptions.knowledge}
            />
            <ul className="type-body mt-6 list-disc space-y-3 pl-6 text-muted-foreground marker:text-primary">
              {niche.knowledgeChecklist.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </Section>
      )}

      <Section>
        <div>
          <SectionHeader
            align="left"
            title="Frequently asked questions"
            description={nicheDescriptions.faq}
          />
          <div className="mt-6 divide-y divide-border rounded-xl border border-border bg-card px-6">
            {niche.faq.map(({ question, answer }) => (
              <div data-faq-item key={question} className="py-5">
                <h3 data-faq-question className="type-h3 text-foreground">
                  {question}
                </h3>
                <p data-faq-answer className="type-body mt-2 text-muted-foreground">
                  {answer}
                </p>
              </div>
            ))}
          </div>
          {niche.safetyNote && (
            <p className="type-body mt-6 rounded-xl border border-border bg-card p-4 text-muted-foreground">
              <Info aria-hidden="true" className="mr-2 inline-block size-4 align-text-bottom" />
              {niche.safetyNote}
            </p>
          )}
        </div>
      </Section>

      <Section>
        <div className={homeStyles.final}>
          <div>
            <h2 className="type-h2 text-foreground">Ready to try Tellvira?</h2>
            <p className="type-body mt-3 text-muted-foreground">
              Start free and set up your assistant from the dashboard. Need help?{" "}
              <Link href="/contact" className="marketing-link">Contact Tellvira</Link>.
            </p>
            <div className="marketing-cta mt-6">
              <MarketingAuthCta variant="primary" size="lg" loggedOutLabel="Start free" />
              <Button asChild variant="secondary" size="lg">
                <Link href="/pricing">See pricing</Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-6 type-body-sm text-muted-foreground">
          <SectionHeader
            align="left"
            title="Related industries"
            description={nicheDescriptions.related}
          />
          <div className="mt-6 flex flex-wrap gap-4">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/solutions/${item.slug}`}
                className="marketing-link underline-offset-4 hover:underline"
              >
                {item.name}
              </Link>
            ))}
            <Link className="marketing-action" href="/solutions">Explore all solutions</Link>
          </div>
        </div>
      </Section>
    </main>
  );
}
