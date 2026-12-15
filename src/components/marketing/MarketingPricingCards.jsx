import { MarketingAuthCta } from "./MarketingAuth";
import { Check, Minus } from "lucide-react";
import { dashboardFeatures, dashboardPrice, dashboardNumber, featureDisplay } from "@/lib/plan-display";
import { PlanFeatureDisclosure } from "./PlanFeatureDisclosure";
import { CONTACT_EMAIL } from "@/config/constants";

function PlanCard({ plan, showAdditionalFeatures }) {
  const features = dashboardFeatures(plan);
  const featured = features.slice(0, 7);
  const extra = features.slice(7);
  const price = dashboardPrice(plan);
  const ctaBase =
    "mt-auto inline-flex w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  const ctaClass =
    plan.key === "starter"
      ? `${ctaBase} btn-primary-gradient text-primary-foreground`
      : `${ctaBase} border border-primary bg-transparent text-primary hover:bg-primary/10`;

  return (
    <article
      data-plan-price={plan.priceCents}
      data-plan-currency={plan.currency}
      className="flex h-full min-w-0 flex-col rounded-xl border border-border bg-card p-6 shadow-sm"
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl font-semibold text-foreground sm:text-2xl">{plan.name}</h3>
        {plan.key === "starter" && <span className="rounded-full bg-accent px-2 py-1 text-xs font-medium text-primary">Most popular</span>}
      </div>
      {plan.description && (
        <p className="mt-3 text-[15px] leading-[1.6] text-muted-foreground">{plan.description}</p>
      )}
      <div className="mt-5 flex flex-wrap items-end gap-2">
        {price && <span className="text-4xl font-semibold text-foreground">{price}</span>}
        {plan.billingInterval && (
          <span className="pb-1 text-sm text-muted-foreground">/ {plan.billingInterval}</span>
        )}
      </div>
      <div className="mt-6 space-y-3 border-t pb-6 pt-5">
        {featured.map((feature) => (
          <DashboardFeatureRow key={feature.key} feature={feature} />
        ))}
        {showAdditionalFeatures && extra.length > 0 && <PlanFeatureDisclosure count={extra.length}>{extra.map((feature) => <DashboardFeatureRow key={feature.key} feature={feature} />)}</PlanFeatureDisclosure>}
      </div>
      <MarketingAuthCta
        loggedOutHref={`/signup?plan=${encodeURIComponent(plan.key)}`}
        loggedInHref="/dashboard/billing"
        loggedOutLabel={plan.key === "free" ? "Start free" : `Choose ${plan.name}`}
        loggedInLabel="Manage plan"
        className={ctaClass}
      />
    </article>
  );
}

export function MarketingPricingCards({ plans, showAdditionalFeatures = true, gridClassName = "mt-8" }) {
  return (
    <>
      <div className={`grid items-stretch gap-4 lg:grid-cols-3 lg:gap-5 ${gridClassName}`}>
        {plans.map((plan) => (
          <PlanCard key={plan.key} plan={plan} showAdditionalFeatures={showAdditionalFeatures} />
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Fair use applies. Questions? <a className="text-primary underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </>
  );
}

function DashboardFeatureRow({ feature }) {
  const { text, enabled } = featureDisplay(feature);
  return (
    <div className="flex items-start gap-2 text-sm leading-[1.5]">
      {enabled ? (
        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
      ) : (
        <Minus className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      )}
      <span className={enabled ? "text-foreground" : "text-muted-foreground"}>{text}</span>
    </div>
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
      <h2 className="text-3xl font-semibold text-foreground">Compare plan limits</h2>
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
                          "No set limit"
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

