"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { WIDGET_SCRIPT_URL } from "@/lib/widget-url";

const DEMO_BOT_ID = (process.env.NEXT_PUBLIC_DEMO_BOT_ID || "").trim();

const NO_DEMO_PREFIXES = ["/docs", "/blog", "/privacy", "/terms", "/refunds"];

function showsDemo(pathname) {
  return !NO_DEMO_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export default function DemoWidgetScript() {
  const pathname = usePathname();

  if (!DEMO_BOT_ID || !showsDemo(pathname || "/")) {
    return null;
  }

  return (
    <Script
      src={WIDGET_SCRIPT_URL}
      strategy="afterInteractive"
      defer
      data-bot-id={DEMO_BOT_ID}
    />
  );
}
