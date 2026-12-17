"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label, RequiredIndicator } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export default function CharLimitInput({
  label,
  id,
  value = "",
  maxLength,
  multiline = false,
  rows,
  className,
  error,
  reserveCounterSpace = true,
  ...props
}) {
  const count = value.length;
  const ratio = Math.min(100, (count / maxLength) * 100);
  const tone =
    count >= maxLength
      ? "text-destructive"
      : ratio >= 90
        ? "text-warning-foreground"
        : "text-muted-foreground";
  const Field = multiline ? Textarea : Input;
  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <Label htmlFor={id}>
          {label}
          {props.required && <RequiredIndicator />}
        </Label>
      )}
      <Field
        id={id}
        value={value}
        maxLength={maxLength}
        rows={multiline ? rows : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {(reserveCounterSpace || ratio >= 80) && (
        <div className="min-h-4 text-right text-xs tabular-nums">
          {ratio >= 80 && <span className={tone}>{count}/{maxLength}</span>}
        </div>
      )}
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
