"use client";

import OverviewPanel from "./OverviewPanel";

const pending = { isPending: true };

export default function DashboardLoading() {
  return <OverviewPanel overview={pending} billing={pending} sources={pending} />;
}
