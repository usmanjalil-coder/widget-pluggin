import Link from "next/link";
import { GoogleAnalytics } from "@next/third-parties/google";
import DemoWidgetScript from "@/components/marketing/DemoWidgetScript";
import { MarketingNav } from "@/components/marketing/MarketingNav";
import MarketingSession from "@/components/marketing/MarketingSession";
import { BrandWordmark } from "@/components/marketing/BrandWordmark";
import { brand } from "@/lib/brand";
import { publishedNiches } from "@/content/niches";
import { publishedPlatforms } from "@/content/platforms";
import { CONTACT_EMAIL } from "@/config/constants";
import { cn } from "@/lib/utils";
import "./marketing.css";

const footerHeadingClass =
  "text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground";
const footerLinkClass =
  "flex min-h-11 items-center text-sm text-muted-foreground motion-safe:transition-colors hover:text-foreground";

const productLinks = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
  { href: "/docs", label: "Docs" },
];

const solutionsLinks = [
  { href: "/wordpress-chatbot", label: "WordPress chatbot" },
  ...publishedPlatforms.map((platform) => ({
    href: `/${platform.slug}`,
    label: `${platform.platform} chatbot`,
  })),
  ...publishedNiches.map((niche) => ({
    href: `/solutions/${niche.slug}`,
    label: niche.name,
  })),
];

const companyLinks = [
  { href: "/contact", label: "Contact" },
  { href: "/blog", label: "Blog" },
  { href: `mailto:${CONTACT_EMAIL}`, label: CONTACT_EMAIL, external: true },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/refunds", label: "Refund Policy" },
];

function FooterColumn({ title, links, className, listClassName }) {
  return (
    <div className={className}>
      <p className={footerHeadingClass}>{title}</p>
      <ul className={cn("mt-2", listClassName)}>
        {links.map((link) => (
          <li key={link.href}>
            {link.external ? (
              <a href={link.href} className={footerLinkClass}>
                {link.label}
              </a>
            ) : (
              <Link href={link.href} className={footerLinkClass}>
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export const dynamic = "error";
export const revalidate = 300;

export default function MarketingLayout({ children }) {
  return (
    <div className="min-h-screen bg-card text-base text-foreground">
      <MarketingSession />
      <MarketingNav />
      {children}
      {process.env.NEXT_PUBLIC_GA_ID && (
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
      )}
      <footer className="border-t border-border bg-background">
        <div className="marketing-container py-12 md:py-16">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-[1.4fr_0.8fr_1.2fr_0.8fr_0.7fr] md:gap-x-8">
            <div className="col-span-2 md:col-span-1">
              <Link href="/" aria-label="Tellvira homepage" className="inline-flex">
                <BrandWordmark />
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-[1.6] text-muted-foreground">
                AI chatbot for small business websites. Answers visitor questions and captures leads.
              </p>
            </div>
            <FooterColumn title="Product" links={productLinks} />
            <FooterColumn
              title="Solutions"
              links={solutionsLinks}
              className="col-span-2 order-last md:order-none md:col-span-1"
              listClassName="columns-2 [&>li]:break-inside-avoid md:columns-1"
            />
            <FooterColumn title="Company" links={companyLinks} />
            <FooterColumn title="Legal" links={legalLinks} />
          </div>
          <div className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground md:mt-12">
            <p>
              © {new Date().getFullYear()} {brand.name}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
      <DemoWidgetScript />
    </div>
  );
}
