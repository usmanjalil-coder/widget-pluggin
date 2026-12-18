"use client";

import styles from "@/components/dashboard/PanelStyles.module.css";
import { useState } from "react";
import { toast as notify } from "sonner";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import CharLimitInput from "@/components/shared/CharLimitInput";
import BotPurposeField from "@/components/shared/BotPurposeField";
import { TEXT_LIMITS } from "@/lib/limits";
import { createBot } from "@/lib/api/bots.api";
import { getErrorMessage, getFieldErrors, isPlanLimitError } from "@/lib/api-errors";
import usePlanLimits from "./usePlanLimits";
import { Tooltip } from "@/components/ui/tooltip";
import { PlanUpgradeHint } from "./PlanGate";

export default function CreateBotDialog({ createDialogOpen, setCreateDialogOpen, onCreated }) {
  const router = useRouter();
  const [newBotName, setNewBotName] = useState("");
  const [purpose, setPurpose] = useState("support");
  const [nameError, setNameError] = useState("");
  const [createError, setCreateError] = useState("");
  const [limitError, setLimitError] = useState("");
  const [creatingBot, setCreatingBot] = useState(false);
  const { canCreateBot, botCreationMessage, refresh } = usePlanLimits();
  const blocked = !canCreateBot || Boolean(limitError);
  const limitMessage = limitError || botCreationMessage;

  function handleOpenChange(open) {
    if (creatingBot) return;
    setCreateDialogOpen(open);
    if (!open) {
      setNameError("");
      setCreateError("");
      setLimitError("");
    }
  }

  const handleBotCreate = async (event) => {
    event.preventDefault();
    if (creatingBot || blocked) return;
    if (!newBotName.trim()) {
      setNameError("Enter a bot name.");
      return;
    }
    setNameError("");
    setCreateError("");
    setCreatingBot(true);

    try {
      const created = await createBot({ name: newBotName.trim(), purpose });
      onCreated(created);
      setNewBotName("");
      setPurpose("support");
      setCreateDialogOpen(false);
      notify.success("Bot created.");
      router.push(`/dashboard/bots/${encodeURIComponent(created.public_id ?? created.id)}?tab=knowledge`);
    } catch (error) {
      if (isPlanLimitError(error)) {
        setLimitError(getErrorMessage(error, "Your plan’s bot limit has been reached."));
        void refresh();
      } else {
        const fields = getFieldErrors(error);
        if (fields.name) setNameError(fields.name);
        else setCreateError(getErrorMessage(error, "Could not create a bot right now."));
      }
    } finally {
      setCreatingBot(false);
    }
  };

  return (
    <Dialog open={createDialogOpen} onOpenChange={handleOpenChange}>
      <DialogContent className={`${styles.surface} ${styles.overviewScale}`}>
        <DialogHeader>
          <DialogTitle>Create bot</DialogTitle>
          <DialogDescription>
            Give your chatbot a name. You can customize it after creating it.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleBotCreate} className="space-y-3">
          <CharLimitInput
            id="new-bot-name"
            label="Bot name"
            required
            reserveCounterSpace={false}
            maxLength={TEXT_LIMITS.botName}
            value={newBotName}
            onChange={(event) => {
              setNewBotName(event.target.value);
              if (nameError) setNameError("");
            }}
            placeholder="e.g. Customer support"
            error={nameError}
            autoFocus
            disabled={creatingBot}
          />
          <BotPurposeField value={purpose} onChange={setPurpose} disabled={creatingBot} />
          {createError && <p role="alert" className="text-xs text-destructive">{createError}</p>}
          {limitMessage && <PlanUpgradeHint id="create-bot-limit" message={limitMessage} role={limitError ? "alert" : "status"} />}
          <DialogFooter className="flex-row justify-end">
            <Button
              type="button"
              variant="secondary"
              size="md"
              disabled={creatingBot}
              onClick={() => handleOpenChange(false)}
            >
              Cancel
            </Button>
            <Tooltip content={limitMessage} disabled={blocked} describedBy="create-bot-limit">
              <Button
                size="md"
                variant="primary"
                loadingLabel="Creating…"
                loading={creatingBot}
                type="submit"
                disabled={blocked}
              >
                Create bot
              </Button>
            </Tooltip>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
