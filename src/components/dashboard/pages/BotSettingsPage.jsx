"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { toggleBotStatus } from "@/lib/api/bots.api";
import { getErrorMessage } from "@/lib/api-errors";
import BotSettingsPanel from "../BotSettingsPanel";
import useBotEditor from "../useBotEditor";
import { useDashboard } from "../dashboard-context";

export default function BotSettingsPage({ onDelete }) {
  const { selectedBotId, setBots, account } = useDashboard();
  const editor = useBotEditor({ selectedBotId, setBots });
  const client = useQueryClient();
  const [changingStatus, setChangingStatus] = useState(false);

  async function changeStatus() {
    if (changingStatus) return;
    setChangingStatus(true);
    try {
      const { status } = await toggleBotStatus(selectedBotId);
      setBots((bots) => bots?.map((bot) =>
        String(bot.public_id ?? bot.id) === String(selectedBotId) ? { ...bot, status } : bot,
      ));
      toast.success(status === "active" ? "Bot resumed." : "Bot paused.", { position: "top-right" });
    } catch (error) {
      toast.error(getErrorMessage(error, "Bot status could not be updated."), { position: "top-right" });
    } finally {
      setChangingStatus(false);
    }
  }

  async function save() {
    const domainsChanged = editor.bot.settings?.allowedDomains !== editor.draft.settings?.allowedDomains;
    const saved = await editor.saveSettings();
    if (saved && domainsChanged) {
      void client.invalidateQueries({ queryKey: ["dashboard", "overview"] });
      void client.invalidateQueries({ queryKey: ["billing", "overview"] });
    }
  }

  return (
    <BotSettingsPanel
      {...editor}
      accountAlertsOff={account?.notifications?.newLead === false}
      saveSettings={save}
      changingStatus={changingStatus}
      changeStatus={changeStatus}
      onDelete={() => onDelete(editor.bot)}
    />
  );
}
