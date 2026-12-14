"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function ApiExampleTabs({ examples }) {
  const [activeId, setActiveId] = useState(examples[0].id);
  const [copied, setCopied] = useState(false);
  const current = examples.find((example) => example.id === activeId) || examples[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex h-[275px] w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-black/40 bg-[#0b1220] p-4 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div role="tablist" aria-label="Code example language" className="flex flex-wrap items-center gap-1">
          {examples.map((example) => {
            const isActive = example.id === activeId;
            return (
              <button
                key={example.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(example.id)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium text-white/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40${
                  isActive ? " bg-white/15 text-white" : ""
                }`}
              >
                {example.label}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          {copied ? (
            <>
              <Check className="size-3.5" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy className="size-3.5" aria-hidden="true" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="mt-3 min-h-0 flex-1 overflow-auto text-[13px] leading-5">
        <code className="font-mono text-slate-100">{current.code}</code>
      </pre>
    </div>
  );
}
