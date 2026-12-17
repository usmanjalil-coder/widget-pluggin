"use client";

import PanelLoading from "@/components/shared/PanelLoading";
import styles from "@/components/dashboard/PanelStyles.module.css";
import { lazy, Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { Bot } from "lucide-react";
import { Badge, Button, EmptyState } from "@/components/ui";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import DeleteBotDialog from "../DeleteBotDialog";
import CreateBotButton, { CREATE_BOT_PATH } from "../CreateBotButton";
import PageHeader from "@/components/shared/PageHeader";
import { deleteBot } from "@/lib/api/bots.api";
import { getErrorMessage } from "@/lib/api-errors";
import { useDashboard } from "../dashboard-context";
import { cn } from "@/lib/utils";
import { botTabs } from "../dashboard-navigation";

const loadAppearancePage = () => import("./AppearancePage");
const loadBotSettingsPage = () => import("./BotSettingsPage");
const loadKnowledgePage = () => import("./KnowledgePage");
const loadInstallPanel = () => import("../InstallPanel");

const AppearancePage = lazy(loadAppearancePage);
const BotSettingsPage = lazy(loadBotSettingsPage);
const KnowledgePage = lazy(loadKnowledgePage);
const InstallPanel = lazy(loadInstallPanel);

export default function BotDetailPage({ botId, routeLoading }) {
  const { bots, botsLoading, botsError, selectedBot, setBots, setSelectedBotId } = useDashboard();
  const [botToDelete, setBotToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") || "knowledge";
  const currentPageLabel = botTabs.find((item) => item.value === tab)?.label || "Appearance";
  useEffect(() => {
    void Promise.all([
      loadAppearancePage(),
      loadBotSettingsPage(),
      loadKnowledgePage(),
      loadInstallPanel(),
    ]);
  }, []);
  const handleTabClick = (event, href) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    window.history.pushState(null, "", href);
  };
  const handleDeleteBot = async () => {
    setDeleting(true);
    try {
      await deleteBot(botId);
      const nextBots = bots.filter(
        (item) => String(item.public_id ?? item.id) !== String(botId),
      );
      setBots(nextBots);
      setSelectedBotId(nextBots[0]?.public_id ?? nextBots[0]?.id ?? "");
      toast("Bot deleted.");
      router.push("/dashboard/bots");
    } catch (deleteError) {
      toast.error(getErrorMessage(deleteError, "Bot could not be deleted."));
    } finally {
      setDeleting(false);
      setBotToDelete(null);
    }
  };
  const settings = tab === "settings";
  const install = tab === "install";
  const appearance = tab === "appearance";
  if (appearance && !botsLoading && !botsError && !bots.length) {
    return (
      <div className={`${styles.surface} ${styles.overviewScale} grid min-h-[calc(100dvh-8rem)] place-items-center`}>
        <EmptyState
          className={`${styles.empty} w-full max-w-md`}
          icon={Bot}
          title="No bot selected"
          body="Select an existing bot from the sidebar or create a new bot to customize its widget appearance."
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <CreateBotButton href={CREATE_BOT_PATH}>Create bot</CreateBotButton>
              <Button asChild variant="secondary">
                <Link href="/dashboard/bots">View all bots</Link>
              </Button>
            </div>
          }
        />
      </div>
    );
  }

  const fallback = (
    <PanelLoading
      title={settings ? "General" : install ? "Embed code" : appearance ? "Branding" : currentPageLabel}
      subtitle={settings ? "Bot purpose, status, limits, and regional preferences."
        : appearance ? "Your public widget identity." : undefined}
      className={install ? "min-h-52" : "min-h-80"}
    />
  );
  const paused = selectedBot?.status === "paused";
  return (
    <div
      className={cn(
        styles.surface,
        (appearance || tab === "knowledge") && styles.overviewScale,
        settings ? "space-y-3" : "space-y-4",
        (settings || appearance) && "-mt-3",
        install && "mx-auto -mt-3 max-w-[1000px] [&_h1]:text-xl [&_h1+p]:text-[13px]",
      )}
    >
      {settings && <SettingsHeader bot={selectedBot} paused={paused} />}
      {!settings && <PageHeader
        title={currentPageLabel}
        description={install ? (
          <>
            {selectedBot?.name}
            <span className="max-sm:hidden">
              {selectedBot?.name && " · "}Embed the widget on your website or connect via API.
            </span>
          </>
        ) : appearance ? (
          <>
            {selectedBot?.name}
            <span className="max-sm:hidden">
              {selectedBot?.name && " · "}Customize how the chat widget looks on your website.
            </span>
          </>
        ) : selectedBot?.name || "Bot details"}
      />}
      <div className={`${styles.surface} flex gap-1 pb-1 ${appearance || settings || install || tab === "knowledge" ? "overflow-x-auto border-b" : "flex-wrap"} ${install ? "max-sm:gap-0 max-sm:justify-between max-sm:[&_a]:min-w-11 max-sm:[&_a]:justify-center max-sm:[&_a]:px-1! max-sm:[&_a]:text-xs!" : ""}`}>
        {botTabs.map((item) => {
          const href = "/dashboard/bots/" + botId + "?tab=" + item.value;

          return (
            <Link
              key={item.value}
              aria-current={tab === item.value ? "page" : undefined}
              href={href}
              onClick={(event) => handleTabClick(event, href)}
              className={`${styles.tab} inline-flex shrink-0 items-center motion-safe:transition-colors`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
      {routeLoading ? fallback : <Suspense fallback={fallback}>
        {tab === "knowledge" ? (
          <KnowledgePage key={botId} embedded />
        ) : tab === "settings" ? (
          <BotSettingsPage key={botId} onDelete={setBotToDelete} />
        ) : install ? (
          <InstallPanel key={botId} selectedBotId={botId} />
        ) : (
          <AppearancePage key={botId} />
        )}
      </Suspense>}
      {botToDelete && (
        <DeleteBotDialog
          requireName
          bot={botToDelete}
          deletingBot={deleting}
          onClose={() => setBotToDelete(null)}
          onDelete={handleDeleteBot}
        />
      )}
    </div>
  );
}

function SettingsHeader({ bot, paused }) {
  return (
    <div className="[&_h1]:text-xl [&_p]:text-[13px]">
      <PageHeader
        title="Settings"
        description={
          <>
            {bot?.name}
            <span className="max-sm:hidden">
              {bot?.name && " · "}
              {paused ? "Bot is paused and will not reply to new visitors."
                : "Configure behavior, domains, notifications, and safety."}
            </span>
          </>
        }
        actions={bot?.status && (
          <Badge tone={paused ? "warning" : "success"}>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
            {paused ? "Paused" : "Active"}
          </Badge>
        )}
      />
    </div>
  );
}
