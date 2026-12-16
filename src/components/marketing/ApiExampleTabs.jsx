"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

export function ApiExampleTabs({ examples }) {
  const [activeId, setActiveId] = useState(examples[0].id);
  const current = examples.find((example) => example.id === activeId) || examples[0];
  const { copied, copy } = useCopyToClipboard({ resetDelay: 1500 });

  const handleCopy = () => {
    void copy(current.code);
  };

  return (
    <div className="flex h-72 w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-black/40 bg-[#0b1220] p-4 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div role="tablist" aria-label="Code example language" className="flex flex-wrap items-center gap-1">
          {examples.map((example) => {
            const isActive = example.id === activeId;
            return (
              <Button
                variant="secondary"
                key={example.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(example.id)}
              >
                {example.label}
              </Button>
            );
          })}
        </div>
        <Button variant="secondary" type="button" onClick={handleCopy}>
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
        </Button>
      </div>
      <pre className="mt-3 min-h-0 flex-1 overflow-auto text-[13px] leading-5">
        <code className="font-mono text-slate-100">{current.code}</code>
      </pre>
    </div>
  );
}
