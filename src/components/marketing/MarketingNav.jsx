import Link from "next/link";
import { BrandWordmark } from "./BrandWordmark";
import MarketingNavControls from "./MarketingNavControls";

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md [--muted-foreground:color-mix(in_srgb,var(--foreground)_68%,var(--background))]">
      <MarketingNavControls
        brand={
          <Link href="/" aria-label="Tellvira home" className="flex min-h-11 items-center">
            <BrandWordmark size={40} boxClassName="w-auto" />
          </Link>
        }
      />
    </header>
  );
}
