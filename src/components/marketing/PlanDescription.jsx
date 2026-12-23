"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Info } from "lucide-react";
import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover";

export default function PlanDescription({ name, description }) {
  const descriptionId = useId();
  const trigger = useRef(null);
  const closeTimer = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  function show() {
    clearTimeout(closeTimer.current);
    setOpen(true);
  }

  function scheduleClose(event) {
    if (event.pointerType !== "mouse" || document.activeElement === trigger.current) return;
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  }

  function handleMouseEnter(event) {
    if (event.pointerType === "mouse") show();
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        <button
          ref={trigger}
          type="button"
          aria-label={`About the ${name} plan`}
          aria-describedby={descriptionId}
          onPointerEnter={handleMouseEnter}
          onPointerLeave={scheduleClose}
          onFocus={show}
          onClick={show}
          className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          <Info aria-hidden="true" className="size-4" />
        </button>
      </PopoverAnchor>
      <span id={descriptionId} hidden>{description}</span>
      <PopoverContent
        role="tooltip"
        sideOffset={6}
        collisionPadding={12}
        className="max-w-[min(calc(100vw-24px),var(--radix-popover-content-available-width))] wrap-anywhere p-3 text-[13px] leading-[18px]"
        onOpenAutoFocus={(event) => event.preventDefault()}
        onCloseAutoFocus={(event) => event.preventDefault()}
        onInteractOutside={(event) => {
          if (trigger.current?.contains(event.target)) event.preventDefault();
        }}
        onPointerEnter={handleMouseEnter}
        onPointerLeave={scheduleClose}
      >
        {description}
      </PopoverContent>
    </Popover>
  );
}
