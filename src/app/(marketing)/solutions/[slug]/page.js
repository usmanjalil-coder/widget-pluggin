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
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Solutions", path: "/solutions" },
            { name: niche.name, path: `/solutions/${niche.slug}` },
          ]}
        />
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-primary">
            {niche.name}
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
            {highlightIndex === -1 ? (
              niche.h1
            ) : (
              <>
                {niche.h1.slice(0, highlightIndex)}<span className="text-highlight">{niche.highlight}</span>{niche.h1.slice(highlightIndex + niche.highlight.length)}
              </>
            )}
          </h1>
          <p className="mt-6 text-base leading-[1.6] text-muted-foreground">{niche.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <MarketingAuthCta loggedOutLabel="Start free" className="rounded-lg btn-primary-gradient px-5 py-3 text-sm font-semibold text-primary-foreground" />
            <Link
              href="/pricing"
              className="rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted"
            >
              See pricing
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/30 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-semibold text-foreground">
            {niche.painPointsHeading || "Questions this helps with"}
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {niche.painPoints.map((point) => (
              <article
                key={point.title}
                className="rounded-xl border border-border bg-card p-6 shadow-sm transition-colors duration-150 hover:border-primary/50"
              >
                <h3 className="text-xl font-semibold text-foreground sm:text-2xl">{point.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-muted-foreground">{point.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-semibold text-foreground">
          {niche.useCasesHeading || "What your assistant can handle"}
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {niche.useCases.map((useCase) => (
            <article
              key={useCase.title}
              className="rounded-xl border border-border bg-card p-6 shadow-sm transition-colors duration-150 hover:border-primary/50"
            >
              <h3 className="text-xl font-semibold text-foreground sm:text-2xl">{useCase.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-muted-foreground">{useCase.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-semibold text-foreground">
            {niche.howItWorksHeading || "Set up and install"}
          </h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {niche.howItWorks.map((step, index) => (
              <li
                key={step.title}
                className="rounded-xl border border-border bg-card p-6 shadow-sm"
              >
                <span className="inline-flex size-7 items-center justify-center rounded-full border border-primary/30 bg-accent-soft text-sm font-semibold text-highlight" aria-label={`Step ${index + 1}`}>{index + 1}</span>
                <h3 className="mt-3 text-xl font-semibold text-foreground sm:text-2xl">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {niche.sampleConversation?.length > 0 && (
        <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-semibold text-foreground">{niche.exampleHeading || "Sample conversation"}</h2>
          <div className="mt-8 space-y-4 rounded-xl border border-border bg-card p-6">
            {niche.sampleConversation.map((message, index) => (
              <p
                key={index}
                className={message.from === "visitor"
                  ? "text-[15px] leading-[1.6] text-foreground"
                  : "border-l-2 border-primary bg-accent-soft text-[15px] leading-[1.6] text-foreground"}
              >
                <strong className="mr-2">{message.from === "visitor" ? "Visitor:" : "Assistant:"}</strong>
                {message.text}
              </p>
            ))}
          </div>
        </section>
      )}

      {niche.sections?.map((section) => (
        <section key={section.heading} className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <h2 className="text-3xl font-semibold text-foreground">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-[15px] leading-[1.6] text-muted-foreground">{paragraph}</p>
          ))}
          {section.bullets?.length > 0 && (
            <ul className="mt-5 list-disc space-y-2 pl-6 text-[15px] leading-[1.6] text-muted-foreground">
              {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
            </ul>
          )}
        </section>
      ))}

      {niche.knowledgeChecklist?.length > 0 && (
        <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <h2 className="text-3xl font-semibold text-foreground">What to add to your knowledge base</h2>
          <ul className="mt-6 list-disc space-y-3 pl-6 text-[15px] leading-[1.6] text-muted-foreground marker:text-primary">
            {niche.knowledgeChecklist.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      )}

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-semibold text-foreground">Frequently asked questions</h2>
        <div className="mt-8 divide-y divide-border rounded-xl border border-border bg-card px-6">
          {niche.faq.map(({ question, answer }) => (
            <div data-faq-item key={question} className="py-5">
              <h3 data-faq-question className="text-xl font-semibold text-foreground sm:text-2xl">
                {question}
              </h3>
              <p data-faq-answer className="mt-2 text-base leading-[1.6] text-muted-foreground">
                {answer}
              </p>
            </div>
          ))}
        </div>
        {niche.safetyNote && (
          <p className="mt-6 rounded-xl border border-border bg-card p-4 text-[15px] leading-[1.6] text-muted-foreground">
            <Info aria-hidden="true" className="mr-2 inline-block size-4 align-text-bottom" />
            {niche.safetyNote}
          </p>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="rounded-2xl border border-border bg-muted/30 p-8">
          <h2 className="text-3xl font-semibold text-foreground">Ready to try Tellvira?</h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-muted-foreground">
            Start free and set up your assistant from the dashboard. Need help?{" "}
            <Link href="/contact" className="text-primary">Contact Tellvira</Link>.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <MarketingAuthCta loggedOutLabel="Start free" className="rounded-lg btn-primary-gradient px-5 py-3 text-sm font-semibold text-primary-foreground" />
            <Link
              href="/pricing"
              className="rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground hover:bg-card"
            >
              See pricing
            </Link>
          </div>
        </div>
        <div className="mt-8 text-sm text-muted-foreground">
          <h2 className="text-3xl font-semibold text-foreground">Related industries</h2>
          <div className="mt-2 flex flex-wrap gap-4">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/solutions/${item.slug}`}
                className="text-primary underline-offset-4 hover:underline"
              >
                {item.name}
              </Link>
            ))}
            <Link href="/solutions" className="text-primary underline-offset-4 hover:underline">
              Explore all solutions
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
