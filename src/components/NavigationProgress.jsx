"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import styles from "./NavigationProgress.module.css";

export default function NavigationProgress() {
  const bar = useRef(null);
  const finish = useRef(() => {});
  const pathname = usePathname();
  const search = useSearchParams().toString();

  useEffect(() => {
    const element = bar.current;
    let showTimer;
    let hideTimer;
    let deadline;
    let active = false;
    const clearTimers = () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
      clearTimeout(deadline);
    };
    const complete = () => {
      clearTimers();
      active = false;
      if (element.dataset.state === "loading") {
        element.dataset.state = "complete";
        hideTimer = setTimeout(() => { element.dataset.state = "idle"; }, 180);
      } else {
        element.dataset.state = "idle";
      }
    };
    finish.current = complete;
    const start = (href) => {
      let target;
      try { target = new URL(href, window.location.href); } catch { return; }
      if (target.origin !== window.location.origin) return;
      if (target.pathname === window.location.pathname && target.search === window.location.search) {
        complete();
        return;
      }
      clearTimers();
      if (!active) {
        element.dataset.state = "idle";
        showTimer = setTimeout(() => { element.dataset.state = "loading"; }, 300);
      } else if (element.dataset.state !== "loading") {
        showTimer = setTimeout(() => { element.dataset.state = "loading"; }, 300);
      }
      active = true;
      // App Router has no public cancellation event. Bound interrupted transitions.
      deadline = setTimeout(complete, 15000);
    };
    const transition = (event) => start(event.detail);
    const click = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey
        || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")
        || link.getAttribute("href").startsWith("#")) return;
      start(link.href);
    };
    const escape = (event) => { if (event.key === "Escape") complete(); };
    window.addEventListener("tellvira:navigation-start", transition);
    document.addEventListener("click", click);
    document.addEventListener("keydown", escape);
    window.addEventListener("pageshow", complete);
    window.addEventListener("pagehide", complete);
    window.addEventListener("error", complete);
    window.addEventListener("unhandledrejection", complete);
    window.navigation?.addEventListener("navigateerror", complete);
    return () => {
      clearTimers();
      finish.current = () => {};
      window.removeEventListener("tellvira:navigation-start", transition);
      document.removeEventListener("click", click);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("pageshow", complete);
      window.removeEventListener("pagehide", complete);
      window.removeEventListener("error", complete);
      window.removeEventListener("unhandledrejection", complete);
      window.navigation?.removeEventListener("navigateerror", complete);
    };
  }, []);

  useEffect(() => { finish.current(); }, [pathname, search]);

  return <div ref={bar} className={styles.bar} data-state="idle" aria-hidden="true" />;
}
