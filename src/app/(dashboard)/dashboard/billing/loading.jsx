"use client";

import { CurrentPlanLoading } from "@/components/dashboard/pages/BillingPage";
import styles from "@/components/dashboard/PanelStyles.module.css";
import PageHeader from "@/components/shared/PageHeader";

export default function Loading() {
  return (
    <div className={`${styles.surface} ${styles.overviewScale} space-y-4`}>
      <PageHeader title="Usage & Billing" description="Your plan and conversation usage this billing cycle." />
      <CurrentPlanLoading />
    </div>
  );
}
