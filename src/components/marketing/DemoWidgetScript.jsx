"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { WIDGET_SCRIPT_URL } from "@/lib/widget-url";
import { WIDGET_VERSION } from "../../../widget/src/version.js";

const DEMO_BOT_ID = (process.env.NEXT_PUBLIC_DEMO_BOT_ID || "").trim();

const NO_DEMO_PREFIXES = ["/dashboard", "/auth", "/login", "/signup","/docs", "/blog", "/privacy", "/terms", "/refunds"];

function showsDemo(pathname) {
  return !NO_DEMO_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

let lifecycle = Promise.resolve();

export default function DemoWidgetScript() {
  const pathname = usePathname();
  useEffect(() => {
    if (!DEMO_BOT_ID || !showsDemo(pathname || "/")) return;
    let cancelled = false;
    let instance;
    let release;
    const ended = new Promise((resolve) => { release = resolve; });
    lifecycle = lifecycle.catch(() => {}).then(async () => {
      if (cancelled) return;
      if (!window.ChatbotWidget?.init || window.ChatbotWidget.version !== WIDGET_VERSION) {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          const url = new URL(WIDGET_SCRIPT_URL, window.location.origin);
          url.searchParams.set("v", WIDGET_VERSION);
          script.src = url.href;
          script.onload = () => { script.remove(); resolve(); };
          script.onerror = () => { script.remove(); reject(new Error("Widget unavailable")); };
          document.head.append(script);
        });
      }
      if (cancelled) return;
      instance = await window.ChatbotWidget.init({ botId: DEMO_BOT_ID });
      if (cancelled) instance?.destroy();
      else {
        await ended;
        instance?.destroy();
      }
    }).catch(() => {});
    return () => {
      cancelled = true;
      instance?.destroy();
      release();
    };
  }, [pathname]);
  return null;
}
