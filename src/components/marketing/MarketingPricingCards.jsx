import { MarketingAuthCta } from "./MarketingAuth";
import { Check, Minus } from "lucide-react";
import { dashboardPrice, dashboardNumber } from "@/lib/plan-display";
import { planCardLines } from "@/lib/pricing-lines";
import PricingLine from "@/components/shared/PricingLine";
import { CONTACT_EMAIL } from "@/config/constants";

function PlanCard({ plan, highlight, home }) {
  const lines = planCardLines(plan).filter(({ key, text }) =>
    !home || !/storage|messages?|tokens?/i.test(key + " " + text),
  );
  const price = dashboardPrice(plan);
  return (
    <article
      data-plan={plan.key}
      data-plan-price={plan.priceCents}
      data-plan-currency={plan.currency}
      className={`flex h-full min-w-0 flex-col rounded-xl border bg-card p-6 shadow-sm transition-[transform,border-color] motion-safe:hover:-translate-y-0.5 ${
        highlight ? "border-[var(--button-orange)]" : "border-border hover:border-primary/50"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="marketing-h3 text-foreground">{plan.name}</h3>
        {plan.key === "starter" && <span className="rounded-full bg-accent px-2 py-1 text-xs font-medium text-accent-foreground">Most popular</span>}
      </div>
      {plan.description && (
        <p className="marketing-body mt-3 text-muted-foreground">{plan.description}</p>
      )}
      <div className="mt-5 flex flex-wrap items-end gap-2">
        {price && <span className="text-4xl font-semibold text-foreground">{price}</span>}
        {plan.billingInterval && (
          <span className="pb-1 text-sm text-muted-foreground">/ {plan.billingInterval}</span>
        )}
      </div>
      <div className="mt-6 flex-1 space-y-3 border-t pb-6 pt-5">
        {lines.map((line) => (
          <PricingLine key={line.key} text={line.text} enabled={line.enabled} />
        ))}
      </div>
      <MarketingAuthCta
        loggedOutHref={`/signup?plan=${encodeURIComponent(plan.key)}`}
        loggedInHref="/dashboard/billing"
        loggedOutLabel={plan.key === "free" ? "Start free" : `Choose ${plan.name}`}
        loggedInLabel="Manage plan"
        size="md"
        variant={highlight ? "primary" : "secondary"}
        className="mt-auto self-center sm:w-full"
      />
    </article>
  );
}

export function MarketingPricingCards({ home = false, plans, highlight = true, gridClassName = "mt-8" }) {
  return (
    <>
      <div className={`grid items-stretch gap-6 lg:grid-cols-3 ${gridClassName}`}>
        {plans.map((plan) => (
          <PlanCard home={home} key={plan.key} plan={plan} highlight={highlight && plan.key === "starter"} />
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Fair use applies. {home && "30-day money-back guarantee. "}Questions? <a className="marketing-link underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </>
  );
}

export function PricingComparison({ plans }) {
  const comparisonKeys = ["bots", "conversations", "messages_per_conversation"];
  const features = Array.from(
    new Map(
      plans.flatMap((plan) => plan.features || []).map((feature) => [feature.key, feature]),
    ).values(),
  ).filter((feature) => comparisonKeys.includes(feature.key));
  if (features.length === 0) return null;

  return (
    <section className="mt-20">
      <h2 className="marketing-h2 text-foreground">Compare plan limits</h2>
      <div className="mt-6 overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full min-w-[620px] text-left text-sm">
          <thead className="border-b bg-muted/30">
            <tr>
              <th scope="col" className="px-5 py-3">
                Feature
              </th>
              {plans.map((plan) => (
                <th scope="col" key={plan.key} className="px-5 py-3">
                  {plan.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {features.map((feature) => (
              <tr key={feature.key} className="border-b last:border-0">
                <th
                  scope="row"
                  className="px-5 py-3 text-left font-medium normal-case tracking-normal text-foreground"
                >
                  {feature.key === "remove_branding" ? "Powered-by badge" : feature.name}
                </th>
                {plans.map((plan) => {
                  const entry = plan.features?.find((item) => item.key === feature.key);
                  return (
                    <td key={plan.key} className="px-5 py-3 text-muted-foreground">
                      {entry?.key === "remove_branding" ? (
                        entry.value ? (
                          "Removed"
                        ) : (
                          "Shown"
                        )
                      ) : entry?.type === "boolean" ? (
                        entry.value ? (
                          <Check className="size-4 text-primary" aria-label="Available" />
                        ) : (
                          <Minus className="size-4" aria-label="Unavailable" />
                        )
                      ) : entry?.type === "number" ? (
                        entry.value === null ? (
                          "Unlimited"
                        ) : (
                          dashboardNumber.format(entry.value)
                        )
                      ) : (
                        entry?.value || "Not configured"
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
