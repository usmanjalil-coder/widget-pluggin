"use client";

import { cloneElement, isValidElement, useId } from "react";
import Link from "next/link";

export function PlanUpgradeHint({ id, message, role }) {
  return (
    <span
      role={role}
      className="block max-w-sm text-xs font-normal text-muted-foreground"
    >
      <span id={id}>{message}</span>{" "}
      <Link
        href="/dashboard/billing"
        className="underline underline-offset-2"
      >
        Upgrade
      </Link>
    </span>
  );
}

export default function PlanGate({ blocked, message, children }) {
  const id = useId();
  if (!blocked) return children;
  const describedChildren = isValidElement(children)
    ? cloneElement(children, {
        "aria-describedby": [children.props["aria-describedby"], id].filter(Boolean).join(" "),
      })
    : children;

  return (
    <span className="inline-flex max-w-full min-w-0 flex-col gap-1">
      {describedChildren}
      <PlanUpgradeHint id={id} message={message} role="status" />
    </span>
  );
}
