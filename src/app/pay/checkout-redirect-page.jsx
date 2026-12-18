"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { changeBillingPlan } from "@/lib/api/billing.api";
import { getErrorMessage } from "@/lib/api-errors";

export default function CheckoutRedirectPage() {
  const router = useRouter();
  const [state, setState] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function startCheckout() {
      const params = new URLSearchParams(window.location.search);
      const planKey = params.get("plan");
      if (!planKey) {
        if (active) setState("missing-plan");
        return;
      }

      try {
        const result = await changeBillingPlan(planKey);
        const checkoutUrl = result?.checkout_url || result?.checkoutUrl;
        if (result?.action === "checkout" && checkoutUrl) {
          window.location.assign(checkoutUrl);
          return;
        }
        router.replace("/dashboard/billing");
      } catch (error) {
        if (!active) return;
        setErrorMessage(getErrorMessage(error, "Could not start checkout."));
        setState("error");
      }
    }

    startCheckout();

    return () => {
      active = false;
    };
  }, [router]);

  const message = {
    loading: "Preparing secure checkout…",
    "missing-plan": "Select a plan from your billing page to continue to checkout.",
    error: errorMessage || "Secure checkout could not open. Return to billing and try again.",
  }[state];

  const showActions = state !== "loading";

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <section className="w-full max-w-md rounded-xl border border-border bg-card p-8 text-center shadow-sm">
        <h1 className="text-xl font-semibold">Secure checkout</h1>
        <p className="mt-3 text-sm text-muted-foreground" role="status" aria-live="polite">
          {message}
        </p>
        {showActions && (
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            {state === "error" && (
              <Button variant="primary" type="button" onClick={() => window.location.reload()}>
                Retry checkout
              </Button>
            )}
            <Button asChild variant="secondary">
              <Link href="/dashboard/billing">Return to billing</Link>
            </Button>
          </div>
        )}
      </section>
    </main>
  );
}
