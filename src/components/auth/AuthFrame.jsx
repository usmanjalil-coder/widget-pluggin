import { Button } from "@/components/ui/button";
import Link from "next/link";
import ThemeToggle from "@/components/shared/ThemeToggle";
import AuthLogo from "./AuthLogo";
import AuthShowcase from "./AuthShowcase";
import styles from "./AuthFrame.module.css";

export default function AuthFrame({ signup = false, compact = false, children }) {
  return (
    <main data-auth-form className={`type-body-sm ${styles.frame}`}>
      <div className="mx-auto grid w-full max-w-[538px] gap-6 lg:max-w-[1100px] lg:grid-cols-2">
        <section className={styles.panel} data-compact={compact}>
          <header className="flex flex-wrap items-center justify-between gap-1">
            <AuthLogo />
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button asChild variant="link">
                <Link href="/">Back to home</Link>
              </Button>
            </div>
          </header>
          {children}
        </section>
        <AuthShowcase signup={signup} />
      </div>
    </main>
  );
}

export function AuthHeading({ eyebrow, title, children }) {
  return (
    <div className="space-y-0.5">
      <p className="type-meta font-medium">{eyebrow}</p>
      <h1 className="type-h3">{title}</h1>
      {children}
    </div>
  );
}
