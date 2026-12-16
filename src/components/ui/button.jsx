import * as React from "react";
import { cva } from "class-variance-authority";
import { Slot } from "radix-ui";
import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./Button.module.css";

const buttonVariants = cva(
  cn(
    styles.control,
    "inline-flex items-center justify-center [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ),
  {
    variants: {
      variant: {
        primary: styles.primary,
        secondary: styles.secondary,
        ghost: styles.ghost,
        destructive: styles.destructive,
        link: styles.link,
      },
      size: {
        sm: styles.small,
        md: styles.medium,
        lg: styles.large,
        icon: cn(styles.medium, styles.icon),
        "icon-sm": cn(styles.small, styles.icon),
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

function Button({
  className,
  variant = "primary",
  size = "md",
  asChild = false,
  loading,
  loadingLabel,
  disabled,
  children,
  ...props
}) {
  const Comp = asChild ? Slot.Root : "button";
  const blocked = disabled || loading;
  let content = children;
  if (loading !== undefined || loadingLabel) {
    const original = asChild ? React.Children.only(children).props.children : children;
    // Both labels occupy the same grid cell so pending text never resizes the action.
    const label = (
      <span className={styles.labels}>
        <span
          aria-hidden={loading || undefined}
          className={loading ? styles.hiddenLabel : undefined}
        >
          {original}
        </span>
        <span aria-hidden={!loading} className={loading ? undefined : styles.hiddenLabel}>
          <LoaderCircle aria-hidden="true" className="size-4 motion-safe:animate-spin" />
          {loadingLabel ?? <span className="sr-only">Loading</span>}
        </span>
      </span>
    );

    content = asChild ? React.cloneElement(children, {}, label) : label;
  }

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      disabled={asChild ? undefined : blocked}
      aria-disabled={asChild && blocked ? true : undefined}
      inert={asChild && blocked ? true : undefined}
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {content}
    </Comp>
  );
}

export { Button, buttonVariants };
