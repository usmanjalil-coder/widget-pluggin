"use client";

import LeadsPanel from "@/components/dashboard/LeadsPanel";
import styles from "@/components/dashboard/PanelStyles.module.css";
import PageHeader from "@/components/shared/PageHeader";

export default function Loading() {
  return (
    <div className={`${styles.surface} ${styles.collection}`}>
      <div className="mb-4">
        <PageHeader title="Leads" description="Manage contacts and appointment requests." />
      </div>
      <LeadsPanel loading leads={[]} query="" status="all" page={1} />
    </div>
  );
}
