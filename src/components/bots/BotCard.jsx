"use client";

import PanelLoading, { LoadingValue } from "@/components/shared/PanelLoading";
import { HEX_COLOR } from "@/lib/limits";
import styles from "@/components/dashboard/PanelStyles.module.css";
import { memo, useCallback, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Copy, Info, MessageSquare, MoreHorizontal, Trash2, Users } from "lucide-react";
import { Button, Switch } from "@/components/ui";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tooltip } from "@/components/ui/tooltip";
import BotAvatar from "./BotAvatar";

function relativeTime(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  const minutes = Math.max(0, Math.floor((Date.now() - date.getTime()) / 60000));
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`;
  return `${Math.floor(minutes / 1440)}d ago`;
}

function BotMetrics({ bot }) {
  return (
    <div className="pointer-events-none relative z-0 mx-5 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 border-y py-3 @max-[18rem]:mx-4 @max-[18rem]:gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <MessageSquare className="size-4 shrink-0 text-muted-foreground @max-[19rem]:hidden" />
          <div>
            <p className="text-[15px] font-semibold tabular-nums leading-[22px] tracking-tight text-foreground">
              {bot ? bot.conversations_count ?? "—" : <LoadingValue />}
            </p>
            <p className="text-xs text-muted-foreground">Conversations</p>
          </div>
        </div>
        <span className="h-9 w-px bg-border" aria-hidden="true" />
        <div className="flex min-w-0 items-center gap-2">
          <Users className="size-4 shrink-0 text-muted-foreground @max-[19rem]:hidden" />
          <div>
            <p className="text-[15px] font-semibold tabular-nums leading-[22px] tracking-tight text-foreground">
              {bot ? bot.leads_count ?? "—" : <LoadingValue />}
            </p>
            <p className="text-xs text-muted-foreground">Leads</p>
          </div>
        </div>
      </div>
  );
}

export function BotCardLoading() {
  return (
    <article aria-busy="true" className="@container flex min-h-[218px] min-w-0 flex-col rounded-xl border bg-card">
      <PanelLoading inline className="min-h-20" label="Loading bot" />
      <BotMetrics />
    </article>
  );
}

function BotCard({ bot, current, onSwitch, onDelete, onToggleStatus }) {
  const botId = bot.public_id ?? bot.id;
  const isActive = bot.status === "active";
  const [statusLoading, setStatusLoading] = useState(false);
  const href = `/dashboard/bots/${encodeURIComponent(botId)}?tab=knowledge`;
  const menus = [
    ["Open", href],
    ["Knowledge Base", href],
    ["Appearance", `/dashboard/bots/${encodeURIComponent(botId)}?tab=appearance`],
    ["Settings", `/dashboard/bots/${encodeURIComponent(botId)}?tab=settings`],
    ["Install", `/dashboard/bots/${encodeURIComponent(botId)}?tab=install`],
  ];
  const copyId = async (event) => {
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(String(botId));
      toast.success("Copied");
    } catch {
      toast.error("Could not copy bot ID");
    }
  };
  const handleStatusChange = useCallback(async () => {
    if (statusLoading) return;
    setStatusLoading(true);
    try {
      await onToggleStatus(bot);
    } finally {
      setStatusLoading(false);
    }
  }, [bot, onToggleStatus, statusLoading]);
  return (
    <article
      className={`group @container relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card motion-safe:transition-colors hover:border-primary/40 focus-within:border-primary/40 ${current ? "ring-1 ring-primary/40" : ""}`}
    >
      <Link
        href={href}
        className="absolute inset-0 z-0 rounded-xl"
        tabIndex={-1}
        aria-hidden="true"
      />
      <div className="relative z-10 flex min-w-0 items-center gap-3 p-5 pb-4 pointer-events-none">
        <BotAvatar
          bot={bot}
          className={HEX_COLOR.test(bot.theme?.primaryColor) ? "size-9 rounded-md" : "size-9 rounded-md text-primary-foreground!"}
        />
        <div className="min-w-0 flex-1">
          <h2 className="text-[15px] font-semibold text-foreground">
            <Tooltip content={bot.name}>
              <Link
                href={href}
                className="pointer-events-auto block truncate rounded-sm focus-visible:outline-2 focus-visible:outline-ring"
                aria-label={`Open ${bot.name} Knowledge Base`}
              >
                {bot.name}
              </Link>
            </Tooltip>
          </h2>
          <div className="flex min-w-0 items-center gap-1">
            <Tooltip content={String(botId)}>
              <Link
                href={href}
                tabIndex={-1}
                className="pointer-events-auto min-w-0 truncate tabular-nums text-[11px] text-muted-foreground"
              >
                {botId}
              </Link>
            </Tooltip>
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              className="pointer-events-auto"
              aria-label={`Copy ${bot.name} bot ID`}
              onClick={copyId}
            >
              <Copy className="size-3.5" />
            </Button>
          </div>
        </div>
        <div className="pointer-events-auto flex shrink-0 items-start gap-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Bot actions"
                onClick={(event) => event.stopPropagation()}
              >
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className={styles.surface} align="end">
              {menus.map(([label, link]) => (
                <DropdownMenuItem key={label} asChild>
                  <Link href={link}>
                    {label}
                  </Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onSelect={(event) => {
                  event.preventDefault();
                  onDelete(bot);
                }}
              >
                <Trash2 className="size-4" />
                Delete bot
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <BotMetrics bot={bot} />
      <div className="relative z-10 mt-auto flex min-h-16 flex-wrap items-center justify-between gap-2 px-5 pt-4 pb-5 pointer-events-none">
        <div className="pointer-events-auto flex min-w-0 max-w-full flex-1 basis-28 items-center gap-2">
          <Switch
            checked={isActive}
            disabled={statusLoading}
            onChange={handleStatusChange}
            aria-label={`${isActive ? "Pause" : "Resume"} ${bot.name}`}
          />
          <span className="min-w-0">
            <span className="block text-xs font-medium text-foreground">
              {statusLoading ? "Updating..." : isActive ? "Active" : "Paused"}
            </span>
            {bot?.last_activity && (
              <span className="block truncate text-[11px] text-muted-foreground">
                Last active {relativeTime(bot.last_activity)}
              </span>
            )}
          </span>
          <Tooltip content="A paused bot cannot start or continue visitor conversations. Resume it whenever you are ready.">
            <Button
              size="icon-sm"
              variant="ghost"
              type="button"
              className="ml-auto"
              aria-label="What happens when a bot is paused?"
              onClick={(event) => event.stopPropagation()}
            >
              <Info className="size-3.5" />
            </Button>
          </Tooltip>
        </div>
        {!current && (
          <Button
            type="button"
            variant="ghost"
            className="pointer-events-auto shrink-0"
            onClick={(event) => {
              event.stopPropagation();
              onSwitch(botId);
            }}
          >
            Switch to this bot
          </Button>
        )}
      </div>
    </article>
  );
}

export default memo(BotCard);
