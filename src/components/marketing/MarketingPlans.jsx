import { MarketingPricingCards, PricingComparison } from "./MarketingPricingCards";
import { getMarketingPlans } from "@/lib/marketing-plans";
import { softwareSchema } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export default async function MarketingPlans({ catalog, home = false, compare = false, highlight = true, gridClassName }) {
  const plans = catalog ?? await getMarketingPlans();

  return (
    <>
      <JsonLd data={softwareSchema(plans)} />
      <MarketingPricingCards home={home} plans={plans} highlight={highlight} gridClassName={gridClassName} />
      {compare && <PricingComparison plans={plans} />}
    </>
  );
}
