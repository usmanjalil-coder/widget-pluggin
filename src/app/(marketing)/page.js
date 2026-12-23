import { homeDescriptions } from "@/content/sectionDescriptions";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Check,
  ChevronDown,
  Code2,
  Globe,
  Home,
  MessagesSquare,
  Palette,
  Smile,
  UtensilsCrossed,
} from "lucide-react";
import { getMarketingPlans } from "@/lib/marketing-plans";
import HomeMotion from "@/components/marketing/HomeMotion";
import styles from "./Home.module.css";
import MarketingPlans from "@/components/marketing/MarketingPlans";
import { MarketingAuthCta } from "@/components/marketing/MarketingAuth";
import InstallExample from "@/components/marketing/InstallExample";
import HeroBackground from "@/components/marketing/HeroBackground";
import HeroDemo from "@/components/marketing/HeroDemo";
import { Section, SectionHeader } from "@/components/marketing/Section";
import { buildMetadata, absoluteUrl, siteConfig, faqSchema, ORGANIZATION_PROFILES } from "@/lib/seo";
import { homeFaq } from "@/content/faqs";
import { apiSection } from "@/content/apiSection";
import {
  finalCta,
  hero,
  useCaseCards,
  useCaseLinks,
  useCasesHeader,
} from "@/content/homepage";
import { ApiExampleTabs } from "@/components/marketing/ApiExampleTabs";
import { JsonLd } from "@/components/marketing/JsonLd";

export const metadata = buildMetadata({
  title: { absolute: "AI Chatbot for Your Website – Capture Leads | Tellvira" },
  description:
    "Add an AI chatbot to your website quickly. Built for small businesses: answers questions, captures leads and collects appointment requests. Start free.",
  path: "/",
});

const steps = [
  {
    title: "Add your content",
    text: "Add your website or upload files (PDF, DOCX, TXT).",
    Visual: ContentSample,
  },
  {
    title: "Customize the look",
    text: "Preview your colors, greeting, and widget placement.",
    Visual: AppearanceSample,
  },
  {
    title: "Paste one line of code",
    text: "Paste the snippet into your website to go live.",
    Visual: InstallExample,
  },
];

const features = [
  {
    title: "Trained on your content",
    icon: BookOpen,
    description: "Answers come from your website pages and uploaded files.",
  },
  {
    title: "Your brand, your look",
    icon: Palette,
    description: "Match colors, greeting and position to your site.",
  },
  {
    title: "Capture leads and requests",
    icon: CalendarCheck,
    description: "Get contact details and appointment requests by email.",
  },
  {
    title: "Works on any website",
    icon: Globe,
    description: "Add one script tag. No plugin needed.",
  },
  {
    title: "Conversation history",
    icon: MessagesSquare,
    description: "Review every chat and follow up with visitors.",
  },
  {
    title: "API access",
    icon: Code2,
    description: "Build your own chat experience with the Chat API.",
  },
];

const useCaseIcons = {
  clinics: Smile,
  "real-estate": Home,
  restaurants: UtensilsCrossed,
};

const previewClass =
  "flex h-full w-full flex-col justify-center rounded-xl border border-border bg-muted/30 p-4 type-meta text-foreground";
const chipClass = "inline-flex rounded-md border border-border bg-card px-2 py-1";

function AppearanceSample() {
  return (
    <div className={previewClass}>
      <div className="flex flex-wrap items-center gap-2">
        {["bg-primary", "bg-[var(--brand-300)]", "bg-muted-foreground", "bg-foreground"].map((color, i) => (
          <span key={color} className={"grid size-5 place-items-center rounded-full " + color}>
            {i === 0 && <Check className="size-3 text-primary-foreground" />}
          </span>
        ))}
        <span className={chipClass}>Inter</span>
      </div>
      <p className="mt-3 w-fit rounded-xl rounded-bl-sm bg-accent px-3 py-2 text-accent-foreground">Hi! How can I help?</p>
    </div>
  );
}

function ContentSample() {
  return (
    <div className={previewClass}>
      <div className="flex flex-wrap items-center gap-2"><span className={chipClass}>yourbusiness.com</span>
        <span className="rounded-full bg-accent px-2 py-1 text-accent-foreground">Crawling...</span></div>
      <div className="mt-3 flex flex-wrap gap-2"><span className={chipClass}>FAQ.pdf</span><span className={chipClass}>Services.docx</span></div>
    </div>
  );
}

export default async function MarketingHome() {
  const plans = await getMarketingPlans();
  const free = plans.some((plan) => plan.key === "free" && plan.priceCents === 0);
  const trust = free ? [hero.freePlan, ...hero.trust] : hero.trust;
  return (
    <main className={styles.home} data-home>
      <HomeMotion />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: siteConfig.name,
            url: absoluteUrl(),
            logo: absoluteUrl(siteConfig.logo),
            email: siteConfig.supportEmail,
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "customer support",
              email: siteConfig.supportEmail,
            },
            sameAs: ORGANIZATION_PROFILES,
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: siteConfig.name,
            url: absoluteUrl(),
          },
          faqSchema(homeFaq),
        ]}
      />

      {/* Hero */}
      <section className={styles.hero}>
        <HeroBackground variant="full" />
        <div className="marketing-container">
          <div className={styles.intro}>
            <h1 className="type-display-h1 text-balance">
              AI chatbot for <span className="text-highlight">your website</span>
            </h1>
            <p className="type-lead max-w-[65ch] text-muted-foreground">
              {hero.subheadline}
            </p>
            <div className="marketing-cta w-full justify-center">
              <MarketingAuthCta
                variant="primary"
                size="lg"
                loggedOutLabel="Start free"
              />
              <Button asChild variant="secondary" size="lg">
                <Link href="#how-it-works">See how it works</Link>
              </Button>
            </div>
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 type-body-sm text-muted-foreground">
              {trust.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <Check className="size-4 text-primary" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.stage}>
            <HeroDemo />
          </div>
        </div>
      </section>

      {/* How it works */}
      <Section id="how-it-works">
        <SectionHeader
          title="How to add an AI chatbot to your website"
          description={homeDescriptions.steps}
        />
        <div className={styles.steps}>
          {steps.map((step, index) => (
            <article key={step.title}>
              <div aria-hidden="true" className={`type-meta ${styles.stepLabel}`}>
                Step {index + 1}
                <span>{index + 1}</span>
              </div>
              <div className={styles.preview}>
                <step.Visual />
              </div>
              <h3 className="type-card-title text-foreground">
                <span className="sr-only">Step {index + 1}. </span>{step.title}
              </h3>
              <p className="type-body mt-3 text-muted-foreground">{step.text}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Features */}
      <Section id="features">
        <SectionHeader title="AI chatbot features" description={homeDescriptions.features} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className={styles.tile}
            >
              <span
                aria-hidden="true"
                className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary"
              >
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="type-card-title mt-4 text-foreground">{title}</h3>
              <p className="type-body mt-2 text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Use cases */}
      <Section id="use-cases">
        <SectionHeader title={useCasesHeader.title} description={useCasesHeader.description} />
        <div className={styles.cases}>
          {useCaseCards.map((card) => {
            const Icon = useCaseIcons[card.icon];
            return (
              <article
                key={card.slug}
                className={styles.tile}
              >
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary"
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <p className={`type-eyebrow ${styles.tag}`}>
                  {card.tag}
                </p>
                <h3 className="type-card-title mt-2 text-foreground">
                  {card.title}
                </h3>
                <ul className="mb-4 mt-3 space-y-2">
                  {card.bullets.map((bullet) => (
                    <li key={bullet} className="type-body flex gap-2 text-muted-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <Link href={card.href} className="marketing-action mt-auto self-start">
                  {card.linkLabel}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
        {/* Cross-links stay inside the section, spaced from the cards, part of section padding. */}
        <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-1">
          {useCaseLinks.map((link) => (
            <Link key={link.href} href={link.href} className="marketing-action">
              {link.label}
            </Link>
          ))}
        </div>
      </Section>

      {/* API */}
      <Section id="api">
        <div className="grid items-center gap-8 lg:grid-cols-[45fr_55fr] lg:gap-12">
          <div className="flex min-w-0 flex-col justify-center">
            <p className="type-eyebrow marketing-link inline-flex w-fit rounded-full border border-primary/20 bg-primary/10 px-3 py-1">
              {apiSection.eyebrow}
            </p>
            <h2 className="type-h2 mt-4 text-foreground">{apiSection.title}</h2>
            <p className="type-body mt-3 text-muted-foreground">
              {apiSection.description}
            </p>
            <ul className="mt-6 space-y-3">
              {apiSection.checklist.map((item) => (
                <li key={item} className="type-body flex gap-2 text-foreground">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-6">
              {apiSection.links.map((link) => (
                <Link key={link.href} href={link.href} className="marketing-action">
                  {link.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
          <div className={styles.code}>
            <ApiExampleTabs examples={apiSection.examples} />
            <Link
              href={apiSection.examplesLink.href}
              className="marketing-action mt-3 self-start"
            >
              {apiSection.examplesLink.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      {/* Pricing */}
      <Section id="pricing">
        <SectionHeader title="Pricing" description={homeDescriptions.pricing} />
        <MarketingPlans catalog={plans} home gridClassName="mt-0" />
        <p className="mt-4 text-center">
          <Link className="marketing-action" href="/pricing">Compare Tellvira pricing and plans</Link>
        </p>
      </Section>

      {/* FAQ */}
      <Section id="faq" innerClassName="max-w-4xl">
        <SectionHeader title="FAQ" description={homeDescriptions.faq} />
        <div className={styles.faq}>
          {homeFaq.map(({ question, answer, links }, index) => (
            <details key={question} name="home-faq" open={index === 0} data-faq-item>
              <summary data-faq-question className="type-body">
                {question}
                <ChevronDown aria-hidden="true" className="size-4 shrink-0" />
              </summary>
              <div data-faq-answer className="type-body">
                <p>{answer}</p>
                {links && (
                  <div className="mt-2 flex flex-wrap gap-x-4">
                    {links.map(({ href, label }) => (
                      <Link className="marketing-action" key={href} href={href}>{label}</Link>
                    ))}
                  </div>
                )}
              </div>
            </details>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <Section>
        <div className={styles.final}>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="type-h2">{finalCta.title}</h2>
              <p className="type-body mt-2 text-muted-foreground">{finalCta.description}</p>
            </div>
            <div className="marketing-cta shrink-0">
              <MarketingAuthCta variant="primary" size="lg" />
              <Button asChild variant="secondary" size="lg">
                <Link href="/contact">Talk to us</Link>
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
