"use client";

import useMarketingObserver from "./useMarketingObserver";

export default function HomeMotion() {
  useMarketingObserver((observe) => {
    const targets = document.querySelectorAll("[data-home] :is(section:not(:first-of-type), article)");
    observe(targets, (entries) => {
      for (const { target, isIntersecting } of entries) {
        target.toggleAttribute("data-in-view", isIntersecting);
        if (isIntersecting) target.setAttribute("data-seen", "");
      }
    });
  });
  return null;
}
