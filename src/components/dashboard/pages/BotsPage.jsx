"use client";

import { useCallback, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import DeleteBotDialog from "../DeleteBotDialog";
import { deleteBot, toggleBotStatus } from "@/lib/api/bots.api";
import { getErrorMessage } from "@/lib/api-errors";
import BotsPanel from "../BotsPanel";
import CreateBotDialog from "../CreateBotDialog";
import { useDashboard } from "../dashboard-context";
import useBotsQuery from "../useBotsQuery";
import usePlanLimits from "../usePlanLimits";

const EMPTY_BOTS = [];
const toBotOptions = (bots) =>
  bots.map(({ public_id, id, name, status }) => ({ id: public_id ?? id, name, status }));

export default function BotsPage() {
  const { selectedBotId, selectBot, setBots: setDashboardBots, setSelectedBotId } = useDashboard();
  const botsResource = useBotsQuery();
  const {
    data: botsData,
    loading: botsLoading,
    error: botsError,
    reload: loadBots,
    setData: setBots,
  } = botsResource;
  const bots = botsData ?? EMPTY_BOTS;
  const [localOpen, setLocalOpen] = useState(false);
  const [queryCanOpen, setQueryCanOpen] = useState(null);
  const [botToDelete, setBotToDelete] = useState(null);
  const [deletingBot, setDeletingBot] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const fromQuery = searchParams.get("create") === "1";
  const { canCreateBot, loading: limitsLoading } = usePlanLimits();

  // Decide once per URL request so a later usage refresh cannot open or close the dialog.
  if (!fromQuery && queryCanOpen !== null) {
    setQueryCanOpen(null);
  } else if (fromQuery && queryCanOpen === null && !limitsLoading) {
    setQueryCanOpen(canCreateBot);
  }

  const setCreateDialogOpen = useCallback(
    (open) => {
      if (open && !canCreateBot) return;
      setLocalOpen(open);
      if (!open && fromQuery) {
        setQueryCanOpen(false);
        router.replace("/dashboard/bots");
      }
    },
    [canCreateBot, fromQuery, router],
  );
  const onCreated = useCallback(
    (created) => {
      const createdId = created.public_id ?? created.id;
      setBots((current) => [
        { ...created, conversations_count: 0, leads_count: 0 },
        ...(current ?? EMPTY_BOTS).filter(
          (bot) => String(bot.public_id ?? bot.id) !== String(createdId),
        ),
      ]);
      setSelectedBotId(createdId);
    },
    [setBots, setSelectedBotId],
  );
  const handleDelete = useCallback(async () => {
    if (!botToDelete) return;

    const deletedId = botToDelete.public_id ?? botToDelete.id;
    setDeletingBot(true);
    try {
      await deleteBot(deletedId);
      const nextBots = bots.filter(
        (item) => String(item.public_id ?? item.id) !== String(deletedId),
      );
      setBots(nextBots);
      if (String(selectedBotId) === String(deletedId)) {
        setSelectedBotId(nextBots[0]?.public_id ?? nextBots[0]?.id ?? "");
      }
      setBotToDelete(null);
      toast.success("Bot deleted.");
    } catch (error) {
      toast.error(getErrorMessage(error, "Bot could not be deleted."));
    } finally {
      setDeletingBot(false);
    }
  }, [botToDelete, bots, selectedBotId, setBots, setSelectedBotId]);
  const handleToggleStatus = useCallback(
    async (bot) => {
      try {
        const result = await toggleBotStatus(bot.public_id ?? bot.id);
        const nextStatus = result?.status;
        const nextBots = setBots((current) =>
          (current ?? EMPTY_BOTS).map((item) =>
            String(item.public_id ?? item.id) === String(bot.public_id ?? bot.id)
              ? { ...item, status: nextStatus }
              : item,
          ),
        );

        setDashboardBots(toBotOptions(nextBots));
        toast.success(nextStatus === "active" ? "Bot resumed." : "Bot paused.");
      } catch (error) {
        toast.error(getErrorMessage(error, "Bot status could not be updated."));
      }
    },
    [setBots, setDashboardBots],
  );
  return (
    <>
      <BotsPanel
        {...{
          bots,
          botsLoading,
          botsError,
          selectedBotId,
          selectBot,
          loadBots,
          setCreateDialogOpen,
          onDelete: setBotToDelete,
          onToggleStatus: handleToggleStatus,
        }}
      />
      <CreateBotDialog
        createDialogOpen={localOpen || (fromQuery && queryCanOpen === true)}
        setCreateDialogOpen={setCreateDialogOpen}
        onCreated={onCreated}
      />
      <DeleteBotDialog bot={botToDelete} deletingBot={deletingBot}
        onClose={() => setBotToDelete(null)} onDelete={handleDelete} />
    </>
  );
}
