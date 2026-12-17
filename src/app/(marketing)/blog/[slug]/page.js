import { SectionHeader } from "@/components/marketing/Section";
import { blogDescriptions } from "@/content/sectionDescriptions";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { JsonLd } from "@/components/marketing/JsonLd";
import { MarketingAuthCta } from "@/components/marketing/MarketingAuth";
import { PostToc } from "@/components/marketing/PostToc";
import { PostBody, buildHeadingIds } from "@/components/marketing/PostBody";
import { publishedNiches } from "@/content/niches";
import { publishedPosts, readingMinutes } from "@/content/posts";
import { absoluteUrl, buildMetadata, faqSchema, siteConfig } from "@/lib/seo";

export const dynamicParams = false;
function formatDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function generateStaticParams() {
  return publishedPosts.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = publishedPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  return buildMetadata({
    title: { absolute: post.metaTitle },
    description: post.metaDescription,
    path: `/blog/${slug}`,
  });
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = publishedPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  const relatedNiches = post.relatedNicheSlugs
    .map((id) => publishedNiches.find((item) => item.slug === id))
    .filter(Boolean);
  const relatedPosts = post.relatedPostSlugs
    .map((id) => publishedPosts.find((item) => item.slug === id))
    .filter(Boolean);
  const highlightIndex = post.highlight ? post.title.indexOf(post.highlight) : -1;
  const headingIds = buildHeadingIds(post.body);
  const toc = post.body
    .map((block, index) => ({ ...block, id: headingIds[index] }))
    .filter((block) => block.type === "h2")
    .map(({ id, text }) => ({ id, text }));
  const showToc = toc.length >= 3;
  const url = absoluteUrl(`/blog/${slug}`);
  const organization = { "@type": "Organization", name: "Tellvira", url: absoluteUrl("/") };
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: [absoluteUrl("/opengraph-image")],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: organization,
    publisher: {
      ...organization,
      logo: { "@type": "ImageObject", url: absoluteUrl(siteConfig.logo) },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <JsonLd data={article} />
      {post.faq?.length > 0 && <JsonLd data={faqSchema(post.faq)} />}
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${slug}` },
        ]}
      />
      <article className="[--toc-offset:96px] [&_h1]:scroll-mt-[var(--toc-offset)] [&_h2]:scroll-mt-[var(--toc-offset)] [&_h3]:scroll-mt-[var(--toc-offset)]">
        <header className="type-prose">
          <p className="type-meta marketing-link font-medium">{post.category}</p>
          <h1 className="mt-4 type-post-h1 text-foreground">
            {highlightIndex === -1 ? (
              post.title
            ) : (
              <>
                {post.title.slice(0, highlightIndex)}<span className="text-highlight">{post.highlight}</span>{post.title.slice(highlightIndex + post.highlight.length)}
              </>
            )}
          </h1>
          <p className="mt-5 type-meta">
            By the Tellvira team · Published{" "}
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> · Updated{" "}
            <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time> · {readingMinutes(post)} min read
          </p>
        </header>
        <div className={`mx-auto mt-10 grid gap-8 lg:gap-10 ${showToc ? "lg:grid-cols-[250px_minmax(0,1fr)]" : "max-w-3xl"}`}>
          {showToc && <PostToc items={toc} />}
          <div className="min-w-0 w-full type-prose">
            <PostBody blocks={post.body} />
            {post.faq?.length > 0 && (
              <section className="mt-16">
                <SectionHeader
                  align="left"
                  headingClassName="text-foreground"
                  title="Frequently asked questions"
                  description={blogDescriptions.faq}
                />
                <div className="mt-6 divide-y divide-border rounded-xl border border-border px-6">
                  {post.faq.map(({ question, answer }) => (
                    <div key={question} data-faq-item className="py-5">
                      <h3 data-faq-question className="text-foreground">
                        {question}
                      </h3>
                      <p data-faq-answer className="mt-2 text-muted-foreground">
                        {answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </article>
      {(relatedNiches.length > 0 || relatedPosts.length > 0) && (
        <div className="mt-16 grid max-w-3xl gap-8 sm:grid-cols-2">
          {relatedNiches.length > 0 && (
            <section>
              <SectionHeader
                align="left"
                headingClassName="type-card-title text-foreground"
                title="Related industries"
                description={blogDescriptions.industries}
              />
              <ul className="mt-4 space-y-2">
                {relatedNiches.map((niche) => (
                  <li key={niche.slug}>
                    <Link href={`/solutions/${niche.slug}`} className="text-primary underline-offset-4 hover:underline">
                      {niche.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {relatedPosts.length > 0 && (
            <section>
              <SectionHeader
                align="left"
                headingClassName="type-card-title text-foreground"
                title="Related posts"
                description={blogDescriptions.posts}
              />
              <ul className="mt-4 space-y-2">
                {relatedPosts.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/blog/${item.slug}`} className="text-primary underline-offset-4 hover:underline">
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
      <section className="mt-16 max-w-3xl rounded-2xl border border-border bg-muted/30 p-8">
        <h2 className="type-card-title text-foreground">
          Ready to answer more website questions?
        </h2>
        <p className="mt-3 type-body text-muted-foreground">
          Start with your existing pages and FAQs. Your team stays in charge of follow-up.
        </p>
        <div className="marketing-cta mt-6">
          <MarketingAuthCta variant="primary" size="md" loggedOutLabel="Start free" />
          <Button asChild variant="secondary" size="md">
            <Link href="/pricing">See pricing</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
