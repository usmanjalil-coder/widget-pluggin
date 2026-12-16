import Link from "next/link";
import { Info } from "lucide-react";
import { notFound } from "next/navigation";
import { MarketingAuthCta } from "@/components/marketing/MarketingAuth";
import { publishedNiches as niches } from "@/content/niches";
import { buildMetadata, faqSchema } from "@/lib/seo";
import { JsonLd } from "@/components/marketing/JsonLd";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";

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
    <main>
      <JsonLd data={faqSchema(niche.faq)} />
      <section className="marketing-container marketing-section">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Solutions", path: "/solutions" },
            { name: niche.name, path: `/solutions/${niche.slug}` },
          ]}
        />
        <div className="max-w-3xl">
          <p className="marketing-eyebrow marketing-link">
            {niche.name}
          </p>
          <h1 className="marketing-h1 mt-4 text-foreground">
            {highlightIndex === -1 ? (
              niche.h1
            ) : (
              <>
                {niche.h1.slice(0, highlightIndex)}<span className="text-highlight">{niche.highlight}</span>{niche.h1.slice(highlightIndex + niche.highlight.length)}
              </>
            )}
          </h1>
          <p className="marketing-body mt-6 max-w-prose text-muted-foreground">{niche.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <MarketingAuthCta loggedOutLabel="Start free" className="inline-flex min-h-11 items-center rounded-lg btn-primary-gradient px-5 py-3 text-sm font-semibold text-primary-foreground" />
            <Link
              href="/pricing"
              className="inline-flex min-h-11 items-center rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted"
            >
              See pricing
            </Link>
          </div>
        </div>
      </section>

      <section className="marketing-section border-y border-border bg-muted/30">
        <div className="marketing-container">
          <h2 className="marketing-h2 text-foreground">
            {niche.painPointsHeading || "Questions this helps with"}
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {niche.painPoints.map((point) => (
              <article
                key={point.title}
                className="rounded-xl border border-border bg-card p-6 shadow-sm transition-colors duration-150 hover:border-primary/50"
              >
                <h3 className="marketing-h3 text-foreground">{point.title}</h3>
                <p className="marketing-body mt-3 text-muted-foreground">{point.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="marketing-section">
        <div className="marketing-container">
          <h2 className="marketing-h2 text-foreground">
            {niche.useCasesHeading || "What your assistant can handle"}
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {niche.useCases.map((useCase) => (
              <article
                key={useCase.title}
                className="rounded-xl border border-border bg-card p-6 shadow-sm transition-colors duration-150 hover:border-primary/50"
              >
                <h3 className="marketing-h3 text-foreground">{useCase.title}</h3>
                <p className="marketing-body mt-3 text-muted-foreground">{useCase.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="marketing-section bg-background">
        <div className="marketing-container">
          <h2 className="marketing-h2 text-foreground">
            {niche.howItWorksHeading || "Set up and install"}
          </h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {niche.howItWorks.map((step, index) => (
              <li
                key={step.title}
                className="rounded-xl border border-border bg-card p-6 shadow-sm"
              >
                <span className="inline-flex size-7 items-center justify-center rounded-full border border-primary/30 bg-accent-soft text-sm font-semibold text-highlight" aria-label={`Step ${index + 1}`}>{index + 1}</span>
                <h3 className="marketing-h3 mt-3 text-foreground">{step.title}</h3>
                <p className="marketing-body mt-3 text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {niche.sampleConversation?.length > 0 && (
        <section className="marketing-section">
          <div className="marketing-container">
            <div className="max-w-2xl">
              <h2 className="marketing-h2 text-foreground">{niche.exampleHeading || "Sample conversation"}</h2>
              <div className="mt-8 space-y-4 rounded-xl border border-border bg-card p-6">
                {niche.sampleConversation.map((message, index) => (
                  <p
                    key={index}
                    className={message.from === "visitor"
                      ? "marketing-body text-foreground"
                      : "marketing-body border-l-2 border-primary bg-accent-soft pl-2 text-foreground"}
                  >
                    <strong className="mr-2">{message.from === "visitor" ? "Visitor:" : "Assistant:"}</strong>
                    {message.text}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {niche.sections?.map((section) => (
        <section key={section.heading} className="marketing-section">
          <div className="marketing-container">
            <div className="max-w-2xl">
              <h2 className="marketing-h2 text-foreground">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="marketing-body mt-5 text-muted-foreground">{paragraph}</p>
              ))}
              {section.bullets?.length > 0 && (
                <ul className="marketing-body mt-5 list-disc space-y-2 pl-6 text-muted-foreground">
                  {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              )}
            </div>
          </div>
        </section>
      ))}

      {niche.knowledgeChecklist?.length > 0 && (
        <section className="marketing-section bg-muted/30">
          <div className="marketing-container">
            <div className="max-w-2xl">
              <h2 className="marketing-h2 text-foreground">What to add to your knowledge base</h2>
              <ul className="marketing-body mt-6 list-disc space-y-3 pl-6 text-muted-foreground marker:text-primary">
                {niche.knowledgeChecklist.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </section>
      )}

      <section className="marketing-section">
        <div className="marketing-container">
          <div className="max-w-2xl">
            <h2 className="marketing-h2 text-foreground">Frequently asked questions</h2>
            <div className="mt-8 divide-y divide-border rounded-xl border border-border bg-card px-6">
              {niche.faq.map(({ question, answer }) => (
                <div data-faq-item key={question} className="py-5">
                  <h3 data-faq-question className="marketing-h3 text-foreground">
                    {question}
                  </h3>
                  <p data-faq-answer className="marketing-body mt-2 text-muted-foreground">
                    {answer}
                  </p>
                </div>
              ))}
            </div>
            {niche.safetyNote && (
              <p className="marketing-body mt-6 rounded-xl border border-border bg-card p-4 text-muted-foreground">
                <Info aria-hidden="true" className="mr-2 inline-block size-4 align-text-bottom" />
                {niche.safetyNote}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="marketing-section">
        <div className="marketing-container">
          <div className="rounded-2xl border border-border bg-muted/30 p-8">
            <h2 className="marketing-h2 text-foreground">Ready to try Tellvira?</h2>
            <p className="marketing-body mt-3 text-muted-foreground">
              Start free and set up your assistant from the dashboard. Need help?{" "}
              <Link href="/contact" className="marketing-link">Contact Tellvira</Link>.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <MarketingAuthCta loggedOutLabel="Start free" className="inline-flex min-h-11 items-center rounded-lg btn-primary-gradient px-5 py-3 text-sm font-semibold text-primary-foreground" />
              <Link
                href="/pricing"
                className="inline-flex min-h-11 items-center rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground hover:bg-card"
              >
                See pricing
              </Link>
            </div>
          </div>
          <div className="mt-8 text-sm text-muted-foreground">
            <h2 className="marketing-h2 text-foreground">Related industries</h2>
            <div className="mt-2 flex flex-wrap gap-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/solutions/${item.slug}`}
                  className="marketing-link underline-offset-4 hover:underline"
                >
                  {item.name}
                </Link>
              ))}
              <Link href="/solutions" className="marketing-link underline-offset-4 hover:underline">
                Explore all solutions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
