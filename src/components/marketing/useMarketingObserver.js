"use client";

import { useEffect, useEffectEvent } from "react";

// Each subscription owns its targets, including cleanup on navigation or replay.
export default function useMarketingObserver(setup, { threshold = 0, rootMargin = "0px", reset } = {}) {
  const subscribe = useEffectEvent(setup);
  useEffect(() => {
    let observer;
    const cleanup = subscribe((targets, notify) => {
      if (typeof IntersectionObserver === "undefined") return;
      observer = new IntersectionObserver(notify, { threshold, rootMargin });
      targets.forEach((target) => observer.observe(target));
    });
    return () => {
      observer?.disconnect();
      cleanup?.();
    };
  }, [threshold, rootMargin, reset]);
}
