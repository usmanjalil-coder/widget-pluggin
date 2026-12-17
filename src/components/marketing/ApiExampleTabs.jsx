"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip } from "@/components/ui/tooltip";
import { CodeCopyButton } from "./ApiCodeBlock";

export function ApiExampleTabs({ examples }) {
  const [activeId, setActiveId] = useState(examples[0].id);
  const current = examples.find((example) => example.id === activeId) || examples[0];

  return (
    <Tabs
      value={current.id}
      onValueChange={setActiveId}
      className="min-w-0 gap-0 overflow-hidden rounded-xl border bg-card shadow-sm"
    >
      <div className="marketing-code-header flex items-center justify-between gap-1 px-1 py-2 sm:gap-2 sm:px-2">
        <TabsList
          aria-label="Code example language"
          className="min-w-0 shrink overflow-x-auto rounded-md p-0.5 group-data-[orientation=horizontal]/tabs:h-8 [scrollbar-width:none]"
        >
          {examples.map((example) => (
            <Tooltip key={example.id} content={example.label}>
              <TabsTrigger
                value={example.id}
                className="h-7 shrink-0 flex-none rounded-sm px-3 py-0 type-meta font-medium data-[state=active]:bg-card data-[state=active]:text-foreground"
              >
                {example.label.split(" (")[0]}
              </TabsTrigger>
            </Tooltip>
          ))}
        </TabsList>
        <CodeCopyButton key={current.id} code={current.code} label={current.label} />
      </div>
      {examples.map((example) => (
        <TabsContent key={example.id} value={example.id} className="min-w-0">
          <pre className="overflow-auto border-t bg-muted p-3 type-body-sm">
            <code>{example.code}</code>
          </pre>
        </TabsContent>
      ))}
    </Tabs>
  );
}
