"use client";

import { Slot, Tooltip as TooltipPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

export function TooltipProvider({ children }) {
  return (
    <TooltipPrimitive.Provider delayDuration={200} skipDelayDuration={0} disableHoverableContent>
      {children}
    </TooltipPrimitive.Provider>
  );
}

function TooltipAnchor(props) {
  const triggerProps = { ...props };
  // Tabs, menus and popovers use their own data-state for styling.
  delete triggerProps["data-state"];
  return <Slot.Root {...triggerProps} />;
}

export function Tooltip({
  content,
  children,
  side = "top",
  disabled,
  label,
  labelledBy,
  describedBy,
  triggerClassName,
}) {
  if (content == null || content === "") return children;

  const trigger = disabled ? (
    <span
      role="group"
      tabIndex={0}
      aria-disabled="true"
      aria-label={label}
      aria-labelledby={labelledBy}
      {...(describedBy ? { "aria-describedby": describedBy } : {})}
      className={cn(
        "inline-flex min-w-0 shrink-0 cursor-not-allowed rounded-md focus-visible:outline-2 focus-visible:outline-ring [&>*]:pointer-events-none",
        triggerClassName,
      )}
    >
      {children}
    </span>
  ) : children;

  return (
    <TooltipPrimitive.Root>
      <TooltipPrimitive.Trigger asChild>
        <TooltipAnchor>{trigger}</TooltipAnchor>
      </TooltipPrimitive.Trigger>
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Content
          data-slot="tooltip-content"
          side={side}
          sideOffset={8}
          collisionPadding={12}
          className="pointer-events-none z-[60] w-fit max-w-[min(260px,var(--radix-tooltip-content-available-width))] wrap-anywhere rounded-md border border-[color-mix(in_srgb,var(--contrast-dark)_80%,var(--contrast-light))] bg-[var(--contrast-dark)] px-3 py-2 text-left text-[13px] leading-[18px] text-[var(--contrast-light)] shadow-sm"
        >
          {content}
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  );
}
