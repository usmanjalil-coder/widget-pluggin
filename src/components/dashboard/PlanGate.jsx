"use client";

import { useId } from "react";
import Link from "next/link";
import { Tooltip } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export function PlanUpgradeHint({ id, message, role, touchOnly = false }) {
  return (
    <span
      role={role}
      className={cn(
        "block max-w-sm text-xs font-normal text-muted-foreground",
        touchOnly && "sr-only [@media(hover:none)]:not-sr-only",
      )}
    >
      <span id={id}>{message}</span>{" "}
      <Link
        href="/dashboard/billing"
        className={cn("underline underline-offset-2", touchOnly && "hidden [@media(hover:none)]:inline")}
      >
        Upgrade
      </Link>
    </span>
  );
}

export default function PlanGate({ blocked, message, children }) {
  const id = useId();
  if (!blocked) return children;
  return (
    <span className="inline-flex max-w-full min-w-0 flex-col gap-1">
      <Tooltip content={message} side="bottom" disabled describedBy={id}>
        {children}
      </Tooltip>
      <PlanUpgradeHint id={id} message={message} touchOnly />
    </span>
  );
}
