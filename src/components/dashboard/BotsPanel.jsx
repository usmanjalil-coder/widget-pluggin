"use client";

import PanelLoading from "@/components/shared/PanelLoading";
import styles from "@/components/dashboard/PanelStyles.module.css";
import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { Button, EmptyState, Input } from "@/components/ui";
import PageHeader from "@/components/shared/PageHeader";
import BotCard, { BotCardLoading } from "@/components/bots/BotCard";

export default function BotsPanel({
  bots,
  botsLoading,
  botsError,
  selectedBotId,
  selectBot,
  loadBots,
  setCreateDialogOpen,
  onDelete,
  onToggleStatus,
}) {
  const [botSearch, setBotSearch] = useState("");
  const visibleBots = useMemo(() => {
    const query = botSearch.trim().toLowerCase();
    return query ? bots.filter((item) => item.name.toLowerCase().includes(query)) : bots;
  }, [bots, botSearch]);

  return (
    <div className={`${styles.surface} ${styles.collection} space-y-4`}>
      <PageHeader
        title="Bots"
        description="Create and manage your chatbots."
        actions={
          <Button type="button" disabled={!setCreateDialogOpen} onClick={() => setCreateDialogOpen(true)}>
            <Plus className="size-4" />
            Create bot
          </Button>
        }
      />
      {bots.length > 6 && (
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={botSearch}
            onChange={(event) => setBotSearch(event.target.value)}
            placeholder="Search bots by name"
            aria-label="Search bots by name"
            className="pl-9"
          />
        </div>
      )}
      {!bots.length && botsLoading ? (
        <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] xl:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => <BotCardLoading key={index} />)}
        </div>
      ) : !bots.length && botsError ? (
        <PanelLoading className="min-h-[218px]" onRetry={loadBots} />
      ) : !bots.length ? (
        <EmptyState className={styles.empty}
          title="No bots yet"
          body="Create your first bot to get started"
          action={
            <Button variant="secondary" type="button" onClick={() => setCreateDialogOpen(true)}>
              <Plus className="size-4" />
              Create bot
            </Button>
          }
        />
      ) : !visibleBots.length ? (
        <EmptyState className={styles.empty} title="No matching bots" body="Try a different name." />
      ) : (
        <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] xl:grid-cols-3">
          {visibleBots.map((item) => (
            <BotCard
              key={item.public_id ?? item.id}
              bot={item}
              current={String(item.public_id ?? item.id) === String(selectedBotId)}
              onSwitch={selectBot}
              onDelete={onDelete}
              onToggleStatus={onToggleStatus}
            />
          ))}
        </div>
      )}
    </div>
  );
}
