import { Suspense } from "react";
import { ButtonSizeProvider } from "@/components/ui";
import DashboardApp from "@/components/dashboard/DashboardApp";

export default function Layout({ children }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <ButtonSizeProvider size="sm">
        <DashboardApp>{children}</DashboardApp>
      </ButtonSizeProvider>
    </Suspense>
  );
}
