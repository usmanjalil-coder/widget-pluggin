"use client";
import AppearancePanel from "../AppearancePanel";
import useBotEditor from "../useBotEditor";
import { useDashboard } from "../dashboard-context";
import usePlanLimits from "../usePlanLimits";

export default function AppearancePage() {
  const { selectedBotId, setBots } = useDashboard();
  const { canRemoveBranding, brandingMessage, loading: planLimitsLoading } = usePlanLimits();
  const editor = useBotEditor({ selectedBotId, setBots, appearance: true, canRemoveBranding });

  return (
    <AppearancePanel
      {...editor}
      selectedBotId={selectedBotId}
      onRetry={editor.reload}
      canRemoveBranding={canRemoveBranding}
      brandingHint={planLimitsLoading ? "Checking your plan’s branding permission…" : brandingMessage}
    />
  );
}
