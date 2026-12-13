"use client";

import useMobileMenuClose from "@/components/shared/useMobileMenuClose";
import ThemeToggle from "@/components/shared/ThemeToggle";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import DashboardSidebar from "./DashboardSidebar";
import { DashboardContext } from "./dashboard-context";
import { botTabs, dashboardPages } from "./dashboard-navigation";
import useBotsQuery from "./useBotsQuery";
import useAccount from "./useAccount";
import { LAST_BOT_STORAGE_KEY } from "@/lib/auth-storage";

const EMPTY_BOTS = [];
const botIdOf = (bot) => String(bot.public_id ?? bot.id);

// Shared chrome only. Route content is supplied by Next.js through children.
export default function DashboardApp({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const searchParams = useSearchParams();
  const botsResource = useBotsQuery();
  const accountResource = useAccount();
  const bots = botsResource.data ?? EMPTY_BOTS;
  const { data: account, setData: setAccountData } = accountResource;
  const [storedBotId, setStoredBotId] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const closeHandlers = useMobileMenuClose(mobileNavOpen, setMobileNavOpen, 1024, searchParams.toString());
  const navigationGuard = useRef(null);
  const routeBotId = typeof params.id === "string" ? params.id : "";
  const storedBotInList = bots.some((bot) => botIdOf(bot) === String(storedBotId));
  const firstBotId = bots.length ? botIdOf(bots[0]) : "";
  // The route param and the last selection are known before /bots resolves, so
  // per-bot pages can start their queries in parallel with the bots request.
  const selectedBotId = routeBotId
    ? routeBotId
    : storedBotId && (storedBotInList || botsResource.loading)
      ? storedBotId
      : firstBotId;
  const selectedBot = useMemo(
    () => bots.find((bot) => botIdOf(bot) === String(selectedBotId)),
    [bots, selectedBotId],
  );
  const isBotDetailPage = Boolean(routeBotId);
  const page = isBotDetailPage ? "Appearance" : dashboardPages[pathname] || "Overview";
  const tabFromQuery = searchParams.get("tab") || "knowledge";
  const currentPageLabel = isBotDetailPage
    ? botTabs.find((tab) => tab.value === tabFromQuery)?.label || "Appearance"
    : page;

  useEffect(() => {
    // Read browser persistence only after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStoredBotId(window.localStorage.getItem(LAST_BOT_STORAGE_KEY) || "");
  }, []);
  useEffect(() => {
    if (!selectedBotId) return;
    window.localStorage.setItem(LAST_BOT_STORAGE_KEY, selectedBotId);
  }, [selectedBotId]);
  useEffect(() => {
    if (routeBotId) {
      // Retain the last detail-page selection when returning to a collection route.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStoredBotId(routeBotId);
    }
  }, [routeBotId]);
  useEffect(() => {
    if (routeBotId || botsResource.loading || !storedBotId) return;
    if (bots.some((bot) => botIdOf(bot) === String(storedBotId))) return;
    // The saved bot is gone (deleted); forget it and fall back to the first bot.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStoredBotId(firstBotId);
    if (!firstBotId) window.localStorage.removeItem(LAST_BOT_STORAGE_KEY);
  }, [routeBotId, botsResource.loading, bots, storedBotId, firstBotId]);

  const selectBot = useCallback(
    (id) => {
      if (navigationGuard.current && !navigationGuard.current()) return false;
      setStoredBotId(id);
      window.localStorage.setItem(LAST_BOT_STORAGE_KEY, id);
      router.push("/dashboard/bots/" + id + "?tab=knowledge");
      setMobileNavOpen(false);
      return true;
    },
    [router],
  );
  const openCreateFromSwitcher = useCallback(() => {
    if (navigationGuard.current && !navigationGuard.current()) return;
    router.push("/dashboard/bots?create=1");
    setMobileNavOpen(false);
  }, [router]);
  const viewAllBots = useCallback(() => {
    if (navigationGuard.current && !navigationGuard.current()) return;
    router.push("/dashboard/bots");
    setMobileNavOpen(false);
  }, [router]);
  const registerNavigationGuard = useCallback((guard) => {
    navigationGuard.current = guard;
    return () => {
      if (navigationGuard.current === guard) navigationGuard.current = null;
    };
  }, []);
  const setBots = botsResource.setData;
  const setAccount = useCallback(
    (update) => setAccountData(typeof update === "function" ? update(account) : update),
    [account, setAccountData],
  );
  const context = useMemo(
    () => ({
      bots,
      botsLoading: botsResource.loading,
      botsError: botsResource.error,
      loadBots: botsResource.reload,
      setBots,
      selectedBotId,
      setSelectedBotId: setStoredBotId,
      selectedBot,
      selectBot,
      account,
      accountLoading: accountResource.loading,
      accountError: accountResource.error,
      loadAccount: accountResource.reload,
      setAccount,
      registerNavigationGuard,
    }),
    [
      bots,
      botsResource.loading,
      botsResource.error,
      botsResource.reload,
      setBots,
      selectedBotId,
      selectedBot,
      selectBot,
      account,
      accountResource.loading,
      accountResource.error,
      accountResource.reload,
      setAccount,
      registerNavigationGuard,
    ],
  );

  const closeNavigation = useCallback(() => setMobileNavOpen(false), []);
  const sidebar = (
    <DashboardSidebar
      bots={bots}
      selectedBotId={selectedBotId}
      selectBot={selectBot}
      openCreateFromSwitcher={openCreateFromSwitcher}
      viewAllBots={viewAllBots}
      page={page}
      tabFromQuery={tabFromQuery}
      account={account}
      onNavigate={closeNavigation}
    />
  );

  return (
    <DashboardContext.Provider value={context}>
      <div className="min-h-screen bg-background text-foreground">
        <div className="flex min-h-screen">
          <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-border bg-card lg:block">
            {sidebar}
          </aside>

          <main
            className={`min-w-0 flex-1 ${page === "Conversations" ? "md:flex md:h-dvh md:flex-col md:overflow-hidden" : ""}`}
          >
            <header
              className={`${page === "Appearance" ? "relative" : "sticky top-0"} z-20 shrink-0 border-b border-border bg-card/90 backdrop-blur-sm`}
            >
              <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="lg:hidden"
                    aria-label="Open navigation"
                    aria-expanded={mobileNavOpen}
                    onClick={() => setMobileNavOpen(true)}
                  >
                    <Menu className="size-5" />
                  </Button>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">
                      {isBotDetailPage
                        ? `Bots / ${selectedBot?.name || "Bot"} / ${currentPageLabel}`
                        : `Dashboard / ${currentPageLabel}`}
                    </p>
                    <p className="truncate text-sm font-semibold text-foreground">
                      {currentPageLabel}
                    </p>
                  </div>
                </div>

                <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                  <ThemeToggle />
                  <Avatar className="hidden sm:flex">
                    <AvatarFallback className="bg-accent text-primary">U</AvatarFallback>
                  </Avatar>
                </div>
              </div>
            </header>
            <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
              {mobileNavOpen && <SheetContent {...closeHandlers} side="left" className="w-64 gap-0 p-0" showCloseButton={false}>
                <SheetHeader className="sr-only">
                  <SheetTitle>Navigation</SheetTitle>
                </SheetHeader>
                {sidebar}
              </SheetContent>}
            </Sheet>

            <div
              className={`mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 ${page === "Conversations" ? "md:min-h-0 md:flex-1 md:py-5 md:pb-4" : ""}`}
            >
              {children}
            </div>
          </main>
        </div>
      </div>
    </DashboardContext.Provider>
  );
}
