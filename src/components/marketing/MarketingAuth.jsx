import { Button } from "@/components/ui/button";
import Link from "next/link";

export function MarketingAuthCta({
  className,
  variant = "secondary",
  size = "md",
  loggedOutHref = "/signup",
  loggedInHref = "/dashboard",
  loggedOutLabel = "Start free",
  loggedInLabel = "Go to dashboard",
}) {
  return (
    <>
      <Button asChild variant={variant} size={size} className={className}>
        <Link href={loggedOutHref} data-marketing-auth="out">
          <CtaLabel label={loggedOutLabel} otherLabel={loggedInLabel} />
        </Link>
      </Button>
      <Button asChild variant={variant} size={size} className={className}>
        <Link href={loggedInHref} data-marketing-auth="in">
          <CtaLabel label={loggedInLabel} otherLabel={loggedOutLabel} />
        </Link>
      </Button>
    </>
  );
}

function CtaLabel({ label, otherLabel }) {
  return (
    <span className="inline-grid text-center">
      <span className="col-start-1 row-start-1">{label}</span>
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">
        {otherLabel}
      </span>
    </span>
  );
}

export function AuthActions({ mobile = false, primary = mobile }) {
  return (
    <div className={mobile ? "mt-4 min-h-20" : "flex min-w-56 justify-end"}>
      <div className={mobile ? "flex flex-col gap-2" : "flex items-center gap-2"}>
        <Button asChild variant="ghost">
          <Link href="/login" data-marketing-auth="out">
            Log in
          </Link>
        </Button>
        <MarketingAuthCta variant={primary ? "primary" : "secondary"} />
      </div>
    </div>
  );
}
