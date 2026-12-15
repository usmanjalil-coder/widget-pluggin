export const dashboardNumber = new Intl.NumberFormat("en-US");

export function dashboardPrice(plan) {
  if (typeof plan.priceCents !== "number" || !plan.currency) return null;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: plan.currency,
    maximumFractionDigits: 0,
  }).format(plan.priceCents / 100);
}
