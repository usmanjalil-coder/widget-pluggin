"use client";

import { Check, CircleAlert, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

export function CodeCopyButton({ code, label }) {
  const { copied, failed, copy } = useCopyToClipboard({ resetDelay: 1800 });
  const status = copied ? "Copied" : failed ? "Copy failed" : "Copy";
  const Icon = copied ? Check : failed ? CircleAlert : Copy;

  return (
    <Tooltip content={failed ? "Copy failed. Select the code block instead." : status}>
      <Button
        type="button"
        size="sm"
        variant="secondary"
        aria-label={`${status} · ${label}`}
        onClick={() => void copy(code)}
      >
        <Icon className="size-4" aria-hidden="true" />
        <span aria-live="polite">{status}</span>
      </Button>
    </Tooltip>
  );
}

export function ApiCodeBlock({ code, label = "Code" }) {
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border bg-card">
      <div className="flex items-center justify-between gap-2 px-3 py-2">
        <span className="type-meta font-medium">{label}</span>
        <CodeCopyButton code={code} label={label} />
      </div>
      <pre className="overflow-x-auto border-t bg-muted p-3 type-body-sm">
        <code>{code}</code>
      </pre>
    </div>
  );
}
