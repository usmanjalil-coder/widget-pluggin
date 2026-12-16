import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import { publishedPosts, readingMinutes } from "@/content/posts";
import { absoluteUrl, buildMetadata } from "@/lib/seo";

function formatDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export const metadata = {
  ...buildMetadata({
    title: { absolute: "Small Business Website Chatbot Guides | Tellvira" },
    description:
      "Practical guides on website FAQs, lead capture, live chat, and installing a content-based assistant for small businesses, written by the Tellvira team.",
    path: "/blog",
  }),
  alternates: {
    canonical: absoluteUrl("/blog"),
    types: { "application/rss+xml": absoluteUrl("/blog/rss.xml") },
  },
};

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
      />
      <div className="max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-primary">
          Tellvira blog
        </p>
        <h1 className="mt-4 text-[32px] font-semibold leading-[1.2] text-foreground sm:text-[40px]">
          Practical guides for small business websites
        </h1>
        <p className="mt-6 max-w-[65ch] marketing-body text-muted-foreground">
          Learn how to answer visitor questions and handle inquiries. Explore{" "}
          <Link href="/solutions" className="text-primary">
            solutions by industry
          </Link>{" "}
          and{" "}
          <Link href="/pricing" className="text-primary">
            Tellvira pricing
          </Link>
          .
        </p>
      </div>
      <div className="mt-12 grid auto-rows-fr gap-5 md:grid-cols-2">
        {publishedPosts.map((post) => (
          <article
            key={post.slug}
            className="group relative flex min-w-0 flex-col rounded-xl border border-border bg-card p-5 shadow-sm hover:border-primary/50 focus-within:ring-2 focus-within:ring-ring"
          >
            <p className="text-[13px] leading-5 text-muted-foreground">
              <span className="marketing-link font-medium">{post.category}</span> ·{" "}
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> ·{" "}
              {readingMinutes(post)} min read
            </p>
            <h2 className="mt-3 text-xl font-semibold leading-[1.3] text-foreground">
              {post.title}
            </h2>
            <p className="mt-3 pb-5 text-[15px] leading-[1.6] text-muted-foreground">
              {post.excerpt}
            </p>
            <Link
              href={`/blog/${post.slug}`}
              aria-label={`Read: ${post.title}`}
              className="marketing-action mt-auto self-start text-sm font-medium after:absolute after:inset-0 group-hover:underline"
            >
              Read article <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
