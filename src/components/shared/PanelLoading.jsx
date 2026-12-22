"use client";

import { Button, Card } from "@/components/ui";
import DelayedLoadingIndicator from "@/components/dashboard/DelayedLoadingIndicator";
import useDelayedLoading from "@/components/dashboard/useDelayedLoading";
import { cn } from "@/lib/utils";

export function LoadingValue() {
  return (
    <span className="text-muted-foreground">
      <span aria-hidden="true" className="whitespace-nowrap tracking-[-0.08em]">--</span>
      <span className="sr-only">Loading</span>
    </span>
  );
}

export default function PanelLoading({
  inline = false,
  title,
  subtitle,
  onRetry,
  footer,
  className,
  label = "Loading dashboard page",
}) {
  const visible = useDelayedLoading(!onRetry, 150);
  const body = (
    <div
      role="group"
      aria-busy={!onRetry}
      aria-label={onRetry ? undefined : label}
      className={cn("grid place-items-center", inline ? className : "flex-1")}
    >
      {onRetry ? (
        <div role="alert" className="text-sm text-muted-foreground">
          Couldn&apos;t load,{" "}
          <Button type="button" variant="link" onClick={() => onRetry()}>Retry</Button>
        </div>
      ) : (
        <DelayedLoadingIndicator visible={visible} />
      )}
    </div>
  );

  if (inline) return body;
  return (
    <Card title={title} subtitle={subtitle} aria-busy={!onRetry}
      className={cn("flex min-h-96 flex-col p-4", className)}>
      {body}
      {footer}
    </Card>
  );
}
