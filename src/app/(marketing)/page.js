import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Code2,
  Globe,
  MessagesSquare,
  KeyRound,
  Layers,
  Palette,
  Check,
  Smile,
  Home,
  UtensilsCrossed,
} from "lucide-react";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import MarketingPlans from "@/components/marketing/MarketingPlans";
import { MarketingAuthCta } from "@/components/marketing/MarketingAuth";
import InstallExample from "@/components/marketing/InstallExample";
import HeroDemo from "@/components/marketing/HeroDemo";
import { buildMetadata, absoluteUrl, siteConfig, faqSchema, ORGANIZATION_PROFILES } from "@/lib/seo";
import { homeFaq } from "@/content/faqs";
import { apiSection } from "@/content/apiSection";
import { ApiExampleTabs } from "@/components/marketing/ApiExampleTabs";
import { JsonLd } from "@/components/marketing/JsonLd";

export const metadata = buildMetadata({
  title: { absolute: "AI Chatbot for Your Website – Capture Leads | Tellvira" },
  description:
    "Add an AI chatbot to your website in minutes. Built for small businesses: answers questions, captures leads and collects appointment requests. Start free.",
  path: "/",
});

const steps = [
  {
    title: "Add your content",
    text: "Add your website, FAQs, or files.",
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
    description: "Answers come from your website, FAQs and files.",
  },
  {
    title: "Your brand, your look",
    icon: Palette,
    description: "Match colors, greeting and position to your site.",
  },
  {
    title: "Leads and appointments",
    icon: CalendarCheck,
    description: "Get contact details and booking requests by email.",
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

const apiItemIcons = {
  chat: MessagesSquare,
  key: KeyRound,
  book: BookOpen,
  stack: Layers,
};

const useCases = [
  {
    label: "Clinics",
    href: "/solutions/dental-practices",
    icon: <Smile className="size-5" aria-hidden="true" />,
  },
  {
    label: "Real estate",
    href: "/solutions/real-estate",
    icon: <Home className="size-5" aria-hidden="true" />,
  },
  {
    label: "Restaurants",
    href: "/solutions/restaurants",
    icon: <UtensilsCrossed className="size-5" aria-hidden="true" />,
  },
];

const previewClass =
  "flex h-full flex-col justify-center rounded-xl border border-border bg-muted/30 p-4 text-xs";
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
        <span className="rounded-full bg-accent px-2 py-1 text-primary">Crawling...</span></div>
      <div className="mt-3 flex flex-wrap gap-2"><span className={chipClass}>FAQ.pdf</span><span className={chipClass}>Services.docx</span></div>
    </div>
  );
}

export default function MarketingHome() {
  return (
    <main>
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
      <section className="mx-auto flex h-auto min-h-0 max-w-7xl items-center px-4 pb-2 pt-12 text-foreground sm:px-6">
        <div className="grid w-full min-w-0 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="min-w-0">
            <h1 className="max-w-xl text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-[3.5rem]">
              AI chatbot for <span className="text-highlight">your website</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-[1.6] text-muted-foreground">
              An AI chatbot for small businesses that answers visitor questions 24/7 from your content and captures leads. Add it to your website with one script tag.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <MarketingAuthCta className="inline-flex h-12 w-full items-center justify-center rounded-full btn-primary-gradient px-7 text-sm font-semibold text-primary-foreground sm:w-auto" />
              <Link href="#how-it-works"
                className="inline-flex h-12 w-full items-center justify-center rounded-full border border-border bg-card px-7 text-sm font-semibold text-foreground hover:bg-background sm:w-auto"
              >See how it works</Link>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              {["Free plan, no credit card", "Your brand, your look", "Cancel anytime"].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <Check className="size-4 text-primary" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="h-auto min-w-0">
            <HeroDemo />
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold text-foreground">How it works</h2>
        </div>
        <div className="mt-12 grid items-stretch gap-x-6 gap-y-9 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="group relative flex h-full min-w-0 flex-col rounded-3xl border border-border bg-card p-6 shadow-sm motion-safe:transition-[transform,box-shadow] motion-safe:hover:-translate-y-0.5 hover:shadow-md md:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute right-6 top-0 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-[var(--brand-600)] font-bold text-[var(--brand-white)] ring-[3px] ring-background motion-safe:transition-transform motion-safe:group-hover:scale-105 md:size-9"
              >
                {index + 1}
              </span>
              <div className="mb-6 min-h-[150px] flex-1 min-w-0"><step.Visual /></div>
              <h3 className="text-xl font-semibold text-foreground sm:text-[22px]">
                <span className="sr-only">Step {index + 1}. </span>{step.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-muted-foreground">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="features"
        className="scroll-mt-20 border-y border-border bg-muted/30 py-10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-semibold">Features</h2>
          <div className="mt-10 grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 md:grid-cols-3">
            {features.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="flex h-full flex-col rounded-xl border border-border bg-card p-5 shadow-sm motion-safe:transition-colors hover:border-primary/40"
              >
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary"
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[17px] font-semibold leading-snug text-foreground">{title}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="api" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold text-foreground">{apiSection.title}</h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-muted-foreground">
            {apiSection.description}
          </p>
        </div>
        <div className="mt-10 grid items-stretch gap-8 md:grid-cols-2 md:gap-12">
          <div className="flex min-w-0 flex-col justify-center">
            <ul className="grid gap-5 sm:grid-cols-2">
              {apiSection.items.map((item) => {
                const Icon = apiItemIcons[item.icon];
                return (
                  <li key={item.title} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[15px] font-semibold text-foreground">{item.title}</h3>
                      <p className="mt-1 text-[14px] leading-[1.5] text-muted-foreground">
                        {item.text}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 flex flex-wrap gap-6 text-sm font-semibold text-primary">
              {apiSection.links.map((link) => (
                <Link key={link.href} href={link.href} className="inline-flex items-center gap-1.5 hover:underline">
                  {link.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
          <div className="flex min-w-0 flex-col">
            <ApiExampleTabs examples={apiSection.examples} />
            <Link
              href={apiSection.examplesLink.href}
              className="mt-2 inline-flex items-center gap-1 self-start text-sm font-semibold text-primary hover:underline"
            >
              {apiSection.examplesLink.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="use-cases"
        className="scroll-mt-20 border-y border-border bg-muted/30 py-10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold text-foreground">Use cases</h2>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {useCases.map(({ label, href, icon }) => (
              <Link key={label} href={href} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-base font-medium hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-safe:transition-transform motion-safe:hover:-translate-y-0.5">
                {icon}{label}<ArrowRight className="size-4 text-primary" aria-hidden="true" />
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm font-semibold text-primary">
            <Link href="/wordpress-chatbot">WordPress chatbot</Link>
            <Link href="/solutions">Explore AI chatbot solutions by industry</Link>
            <Link href="/solutions/dental-practices">AI receptionist for dental practices</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold text-foreground">Pricing</h2>
        </div>
        <MarketingPlans />
        <p className="mt-3 text-center text-sm text-muted-foreground">
          30-day money-back guarantee
        </p>
        <p className="mt-6 text-center">
          <Link href="/pricing" className="font-semibold text-primary">
            Compare Tellvira pricing and plans
          </Link>
        </p>
      </section>

      <section id="faq" className="scroll-mt-20 bg-background py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold text-foreground">FAQ</h2>
          </div>
          <div className="mt-10">
            <FaqAccordion />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="rounded-[32px] bg-foreground px-6 py-10 text-card shadow-sm sm:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="text-3xl font-semibold">Start your website assistant today.</h2>
            <div className="flex flex-wrap gap-3">
              <MarketingAuthCta className="rounded-full btn-primary-gradient px-5 py-3 text-sm font-semibold text-primary-foreground" />
              <Link
                href="/contact"
                className="rounded-full border border-border px-5 py-3 text-sm font-semibold text-card hover:bg-muted hover:text-foreground"
              >
                Talk to us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
