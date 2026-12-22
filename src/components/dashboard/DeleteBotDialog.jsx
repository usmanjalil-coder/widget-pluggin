import { useState } from "react";
import { TriangleAlert } from "lucide-react";
import settings from "./BotSettings.module.css";
import styles from "@/components/dashboard/PanelStyles.module.css";
import { Button, Input, Label } from "@/components/ui";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function DeleteBotDialog({ bot, deletingBot, onClose, onDelete, requireName = false }) {
  const [name, setName] = useState("");
  const matches = !requireName || (bot?.name && name === bot.name);
  return (
    <Dialog
      open={Boolean(bot)}
      onOpenChange={(open) => {
        if (!open && !deletingBot) onClose();
      }}
    >
      <DialogContent className={requireName ? `${styles.surface} ${settings.dialog} sm:max-w-md` : `${styles.surface} ${styles.overviewScale}`}>
        <DialogHeader>
          <DialogTitle>
            {requireName ? (
              <span className="flex items-center gap-2">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-destructive-bg text-destructive">
                  <TriangleAlert aria-hidden="true" className="size-5" />
                </span>
                Delete bot permanently?
              </span>
            ) : <>Delete {bot?.name}?</>}
          </DialogTitle>
          <DialogDescription>
            {requireName ? (
              <>This permanently deletes <strong className="text-foreground">{bot?.name}</strong>,
                its knowledge sources and conversation history. This cannot be undone.</>
            ) : "This permanently removes the bot and its dashboard configuration."}
          </DialogDescription>
        </DialogHeader>
        {requireName && (
          <div className="space-y-1.5">
            <Label htmlFor="confirm-bot-name" className="block">
              Type <strong>{bot?.name}</strong> to confirm
            </Label>
            <Input id="confirm-bot-name" placeholder={bot?.name} value={name}
              autoComplete="off" spellCheck={false} disabled={deletingBot}
              onChange={(event) => setName(event.target.value)} />
          </div>
        )}
        <DialogFooter equalActions>
          <Button type="button" variant="secondary" disabled={deletingBot} onClick={onClose}>
            Cancel
          </Button>
          <Button
            size="md"
            loadingLabel="Deleting…"
            loading={deletingBot}
            type="button"
            variant="destructive"
            disabled={deletingBot || !matches}
            onClick={onDelete}
          >
            Delete bot
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
