import { publishedNiches } from "@/content/niches";

export const hero = {
  subheadline:
    "Add your website or files (PDF, DOCX, TXT). Tellvira answers visitor questions around the clock, captures leads and booking requests, and installs with one line of code.",
  trust: [
    "Free plan (50 conversations/month)",
    "No credit card required",
    "Cancel anytime",
  ],
};

const useCaseCopy = {
  "dental-practices": {
    icon: "clinics",
    tag: "Clinics",
    title: "Answer patient questions and capture appointment requests",
    bullets: [
      "Answers hours and service questions from your site",
      "Captures appointment requests after hours",
      "Sends new inquiries to your team",
    ],
    linkLabel: "See clinics setup",
  },
  "real-estate": {
    icon: "real-estate",
    tag: "Real estate",
    title: "Answer listing questions and capture viewing requests",
    bullets: [
      "Answers listing and neighborhood questions",
      "Collects buyer contact details",
      "Captures viewing requests while agents are busy",
    ],
    linkLabel: "See real estate setup",
  },
  restaurants: {
    icon: "restaurants",
    tag: "Restaurants",
    title: "Share menu details and capture reservation requests",
    bullets: [
      "Answers dietary, parking and hours questions",
      "Captures party-size and reservation requests",
      "Works from your menu PDF or website",
    ],
    linkLabel: "See restaurants setup",
  },
};

export const useCasesHeader = {
  title: "Built for businesses that run on inquiries",
  description:
    "See how local businesses use Tellvira to answer questions and capture requests automatically.",
};

export const useCaseCards = publishedNiches
  .filter((niche) => useCaseCopy[niche.slug])
  .map((niche) => ({
    slug: niche.slug,
    href: `/solutions/${niche.slug}`,
    ...useCaseCopy[niche.slug],
  }));

export const useCaseLinks = [
  { label: "WordPress chatbot", href: "/wordpress-chatbot" },
  { label: "Explore AI chatbot solutions by industry", href: "/solutions" },
  {
    label: "AI receptionist for dental practices",
    href: "/solutions/dental-practices",
  },
];

export const finalCta = {
  title: "Stop losing visitors who leave without asking.",
  description: "Let Tellvira answer 24/7 and send you the lead.",
};
