"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { getWidgetSnippet } from "@/lib/widget-script-url";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

export default function InstallExample({ scriptUrl, className = "p-3" }) {
  const code = useRef(null);
  const snippet = getWidgetSnippet("YOUR_BOT_ID", scriptUrl);
  const { copied, failed, copy } = useCopyToClipboard({ resetDelay: 2000 });
  const status = copied ? "Copied" : failed ? "Copy selected text" : "Copy";

  function fallbackCopy() {
    if (!code.current) return false;
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(code.current);
    selection?.removeAllRanges();
    selection?.addRange(range);
    try {
      return document.execCommand("copy");
    } catch {
      // The snippet stays selected for manual copying.
      return false;
    }
  }

  return (
    <div className={`flex h-full min-w-0 flex-col rounded-xl border border-border bg-muted/30 ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="type-meta font-medium">index.html</span>
        <Button size="sm" variant="secondary" onClick={() => void copy(snippet, { fallback: fallbackCopy })}>
          <span aria-live="polite">{status}</span>
        </Button>
      </div>
      <pre className="m-0 mt-2 flex-1 overflow-x-auto type-body-sm">
        <code ref={code}>{snippet}</code>
      </pre>
    </div>
  );
}
