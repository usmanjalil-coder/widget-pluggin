"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { getWidgetSnippet } from "@/lib/widget-script-url";

export default function InstallExample() {
  const code = useRef(null);
  const timer = useRef(null);
  const [status, setStatus] = useState("Copy");
  const snippet = getWidgetSnippet("YOUR_BOT_ID");
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let copied = false;
    try {
      await navigator.clipboard.writeText(snippet);
      copied = true;
    } catch {
      if (!code.current) return;
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(code.current);
      selection?.removeAllRanges();
      selection?.addRange(range);
      try {
        copied = document.execCommand("copy");
      } catch {
        // The snippet stays selected for manual copying.
      }
    }
    if (!code.current) return;
    setStatus(copied ? "Copied" : "Copy selected text");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("Copy"), 2000);
  }

  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-muted/30 p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-medium text-muted-foreground">index.html</span>
        <Button
          size="xs"
          variant="outline"
          onClick={copy}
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
