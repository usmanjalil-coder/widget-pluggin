import { Suspense } from "react";
import NavigationProgress from "@/components/NavigationProgress";
import { siteTheme, siteBrowserColors } from "@/config/theme";
import "./globals.css";
import { brand } from "@/lib/brand";
import localFont from "next/font/local";
import ThemeProvider from "@/components/ThemeProvider";
import { buildMetadata, siteConfig, SITE_URL } from "@/lib/seo";
import { AUTH_TOKEN_KEY } from "@/lib/auth-storage";

const authAppearanceScript = `try{if(localStorage.getItem(${JSON.stringify(AUTH_TOKEN_KEY)})!==null)document.documentElement.dataset.auth="in"}catch{}`;

const inter = localFont({
  src: "../assets/inter-latin.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "400 700",
});

export const metadata = {
  ...buildMetadata(),
  metadataBase: new URL(SITE_URL),
  applicationName: siteConfig.name,
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    title: brand.name,
  },
  title: {
    default: "Tellvira: AI Chatbot for Small Business Websites",
    template: "%s | Tellvira",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: siteBrowserColors.light },
    { media: "(prefers-color-scheme: dark)", color: siteBrowserColors.dark },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme={siteTheme} className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: authAppearanceScript }} />
      </head>
      <body className="min-h-full bg-background text-foreground">
        <ThemeProvider>
          <Suspense fallback={null}><NavigationProgress /></Suspense>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
