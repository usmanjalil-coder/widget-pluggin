"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Copy text to the clipboard and expose a short-lived result state.
 *
 * The caller can pass a `fallback` function for browsers where the async
 * Clipboard API is unavailable; it should select the text and run
 * `document.execCommand("copy")`, returning whether the copy succeeded.
 *
 * The reset timer is cleared when the component unmounts.
 */
export function useCopyToClipboard({ resetDelay = 1500 } = {}) {
  const [state, setState] = useState("idle");
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const copy = useCallback(
    async (text, { fallback } = {}) => {
      let copied = false;

      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        try {
          copied = fallback ? Boolean(fallback()) : false;
        } catch {
          copied = false;
        }
      }

      clearTimeout(timerRef.current);
      setState(copied ? "copied" : "failed");
      timerRef.current = setTimeout(() => setState("idle"), resetDelay);

      return copied;
    },
    [resetDelay],
  );

  return {
    copied: state === "copied",
    failed: state === "failed",
    copy,
  };
}
