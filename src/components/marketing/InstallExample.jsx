"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { getWidgetSnippet } from "@/lib/widget-script-url";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

export default function InstallExample() {
  const code = useRef(null);
  const snippet = getWidgetSnippet("YOUR_BOT_ID");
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
    <div className="flex h-full flex-col rounded-xl border border-border bg-muted/30 p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-medium text-muted-foreground">index.html</span>
        <Button
          size="xs"
          variant="outline"
          onClick={() => void copy(snippet, { fallback: fallbackCopy })}
          className="motion-reduce:transition-none"
        >
          <span aria-live="polite">{status}</span>
        </Button>
      </div>
      <pre className="m-0 mt-2 flex-1 whitespace-pre-wrap break-all text-[12px] leading-5">
        <code ref={code}>{snippet}</code>
      </pre>
    </div>
  );
}
