import Link from "next/link";
import { publishedNiches } from "@/content/niches";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/marketing/Breadcrumbs";
import HeroBackground from "@/components/marketing/HeroBackground";

export const metadata = buildMetadata({
  title: "AI Chatbot Solutions for Business by Industry",
  description:
    "Explore AI chatbot solutions for business websites. See how Tellvira answers routine questions, captures leads and collects appointment requests for your team.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <main>
      <header className="relative isolate overflow-hidden">
        <HeroBackground variant="subtle" />
        <div className="marketing-container marketing-section pb-10">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Solutions", path: "/solutions" },
            ]}
          />
          <div className="max-w-xl">
            <p className="marketing-eyebrow marketing-link">Solutions</p>
            <h1 className="marketing-h1 mt-3 text-foreground">
              AI chatbot solutions by industry
            </h1>
            <p className="marketing-body mt-4 text-muted-foreground">
              See how a website assistant can answer routine questions and pass inquiries to your team.
              {" "}Explore <Link href="/pricing" className="marketing-link">AI chatbot pricing</Link>
              {" "}or <Link href="/contact" className="marketing-link">contact Tellvira</Link> for help.
            </p>
          </div>
        </div>
      </header>
      <div className="marketing-container marketing-section pt-0">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {publishedNiches.map((niche) => (
            <article
              key={niche.slug}
              className="rounded-xl border border-border bg-card p-6 shadow-sm"
            >
              <h2 className="marketing-h2 text-foreground">{niche.name}</h2>
              <p className="marketing-body mt-3 text-muted-foreground">{niche.summary || niche.intro}</p>
              <Link className="marketing-action mt-6" href={`/solutions/${niche.slug}`}>Explore {niche.name.toLowerCase()}</Link>
            </article>
          ))}
        </div>
        <p className="marketing-body mt-8 text-muted-foreground">Also works for salons and online stores: answer service or policy questions from your content and pass inquiries to your team.</p>
      </div>
    </main>
  );
}
