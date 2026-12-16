"use client";

import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { homeFaq } from "@/content/faqs";

export function FaqAccordion({ items = homeFaq }) {
  const [expanded, setExpanded] = useState("faq-0");
  return (
    <Accordion
      type="single"
      collapsible
      value={expanded}
      onValueChange={setExpanded}
      className="rounded-xl border border-border bg-card px-5 shadow-sm"
    >
      {items.map(({ question, answer, links }, index) => (
        <AccordionItem data-faq-item key={question} value={`faq-${index}`}>
          <AccordionTrigger data-faq-question className="text-base">
            {question}
          </AccordionTrigger>
          <AccordionContent
            forceMount
            hidden={expanded !== `faq-${index}`}
            data-faq-answer
            className="text-base leading-[1.6] text-muted-foreground"
          >
            <span className="block">{answer}</span>
            {Array.isArray(links) && links.length > 0 ? (
              <span className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={buttonVariants({ variant: "link" })}
                  >
                    {link.label}
                  </Link>
                ))}
              </span>
            ) : null}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
