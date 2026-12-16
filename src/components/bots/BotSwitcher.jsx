"use client";

import { memo, useState } from "react";
import { Check, ChevronsUpDown, LayoutGrid, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui";
import styles from "@/components/dashboard/PanelStyles.module.css";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import BotAvatar from "./BotAvatar";
import { cn } from "@/lib/utils";

const menuRow = "w-full min-w-0 justify-start";

function BotSwitcher({
  bots = [],
  selectedId,
  onSelect,
  onCreate,
  onViewAll,
  collapsed = false,
  triggerClassName,
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const selected =
    bots.find((bot) => String(bot.public_id ?? bot.id) === String(selectedId)) || bots[0];
  const visible = bots.filter((bot) =>
    `${bot.name} ${bot.public_id ?? bot.id}`.toLowerCase().includes(query.toLowerCase()),
  );
  const name = selected?.name || "No bot selected";
  const trigger = (
    <PopoverTrigger asChild>
      <Button
        size={collapsed ? "icon-sm" : "sm"}
        type="button"
        variant="secondary"
        className={cn(
          "min-w-0 shrink-0",
          collapsed ? "self-center" : "w-full justify-start",
          triggerClassName,
        )}
        aria-label={`${name}${selected?.status ? ", " + selected.status : ""}. Switch bot`}
      >
        {selected ? (
          <BotAvatar bot={selected} className="size-6 rounded-md text-[11px]" />
        ) : (
          <span className="grid size-6 shrink-0 place-items-center rounded-md border border-dashed border-muted-foreground/50 text-muted-foreground">
            <Plus aria-hidden="true" />
          </span>
        )}
        {!collapsed && (
          <>
            <span
              className={cn(
                "min-w-0 flex-1 truncate text-left",
                !selected && "text-muted-foreground",
              )}
            >
              {name}
            </span>
            <ChevronsUpDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          </>
        )}
      </Button>
    </PopoverTrigger>
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      {collapsed ? (
        <Tooltip>
          <TooltipTrigger asChild>{trigger}</TooltipTrigger>
          <TooltipContent side="right" sideOffset={10}>
            {name} · Switch bot
          </TooltipContent>
        </Tooltip>
      ) : (
        trigger
      )}
      <PopoverContent
        align="start"
        side={collapsed ? "right" : "bottom"}
        aria-label="Switch bot"
        className={`${styles.controls} max-h-[var(--radix-popover-content-available-height)] w-[var(--radix-popover-trigger-width)] min-w-52 max-w-[calc(100vw-2rem)] overflow-y-auto p-1`}
      >
        {bots.length > 6 && (
          <div className="relative pb-1">
            <Search className="absolute top-1/2 -translate-y-1/2 left-2 size-4 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search bots"
              className="pl-8 md:text-xs"
              aria-label="Search bots"
            />
          </div>
        )}
        <div
          role="group"
          aria-label="Bots"
          className="max-h-64 overflow-x-hidden overflow-y-auto"
        >
          {visible.map((bot) => (
            <Button
              variant="ghost"
              key={bot.public_id ?? bot.id}
              type="button"
              aria-pressed={String(bot.public_id ?? bot.id) === String(selectedId)}
              className={cn(menuRow, "text-left")}
              onClick={() => {
                if (onSelect(bot.public_id ?? bot.id) !== false) setOpen(false);
              }}
            >
              <BotAvatar bot={bot} className="size-6 shrink-0 rounded-md text-[11px]" />
              <span className="min-w-0 flex-1 truncate">{bot.name}</span>
              <span
                title={bot.status || "Status unavailable"}
                aria-hidden="true"
                className={`size-1.5 shrink-0 rounded-full ${bot.status === "active" ? "bg-success" : "bg-muted-foreground"}`}
              />
              <span className="sr-only">{bot.status || "Status unavailable"}</span>
              {String(bot.public_id ?? bot.id) === String(selectedId) && (
                <Check className="size-3.5 shrink-0 text-current" />
              )}
            </Button>
          ))}
          {!visible.length && <p className="p-3 text-xs text-muted-foreground">No bots found.</p>}
        </div>
        <div className="mt-1 border-t border-border pt-1">
          <Button
            variant="ghost"
            type="button"
            className={menuRow}
            onClick={() => {
              setOpen(false);
              onCreate();
            }}
          >
            <Plus className="size-4" /> Create bot
          </Button>
          <Button
            variant="ghost"
            type="button"
            className={menuRow}
            onClick={() => {
              setOpen(false);
              onViewAll();
            }}
          >
            <LayoutGrid className="size-4" /> View all bots
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default memo(BotSwitcher);
