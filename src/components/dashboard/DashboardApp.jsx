"use client";

import useMobileMenuClose from "@/components/shared/useMobileMenuClose";
import ThemeToggle from "@/components/shared/ThemeToggle";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import styles from "./PanelStyles.module.css";
import DashboardSidebar from "./DashboardSidebar";
import { CREATE_BOT_PATH } from "./CreateBotButton";
import { DashboardContext } from "./dashboard-context";
import { botTabs, dashboardPages } from "./dashboard-navigation";
import useBotsQuery from "./useBotsQuery";
import useAccount from "./useAccount";
import { LAST_BOT_STORAGE_KEY } from "@/lib/auth-storage";

const EMPTY_BOTS = [];
const botIdOf = (bot) => String(bot.public_id ?? bot.id);

const SIDEBAR_KEY = "chatbot-sidebar-collapsed";

function readPreference(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function savePreference(key, value) {
  try {
    if (value == null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    // Keep navigation usable when browser storage is disabled.
  }
}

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
  const [collapsed, setCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { onClick: closeOnLink } = useMobileMenuClose(
    mobileNavOpen,
    setMobileNavOpen,
    768,
    searchParams.toString(),
  );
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
    setStoredBotId(readPreference(LAST_BOT_STORAGE_KEY) || "");
    setCollapsed(readPreference(SIDEBAR_KEY) === "true");
  }, []);
  useEffect(() => {
    if (!selectedBotId) return;
    savePreference(LAST_BOT_STORAGE_KEY, selectedBotId);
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
    if (!firstBotId) savePreference(LAST_BOT_STORAGE_KEY, null);
  }, [routeBotId, botsResource.loading, bots, storedBotId, firstBotId]);

  const selectBot = useCallback(
    (id) => {
      if (navigationGuard.current && !navigationGuard.current()) return false;
      setStoredBotId(id);
      savePreference(LAST_BOT_STORAGE_KEY, id);
      router.push("/dashboard/bots/" + id + "?tab=knowledge");
      setMobileNavOpen(false);
      return true;
    },
    [router],
  );
  const openCreateFromSwitcher = useCallback(() => {
    if (navigationGuard.current && !navigationGuard.current()) return;
    router.push(CREATE_BOT_PATH);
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
  const toggleSidebar = useCallback(() => {
    setCollapsed(!collapsed);
    savePreference(SIDEBAR_KEY, String(!collapsed));
  }, [collapsed]);
  const sidebarProps = {
    bots,
    selectedBotId,
    selectBot,
    openCreateFromSwitcher,
    viewAllBots,
    page,
    tabFromQuery,
    account,
    onNavigate: closeNavigation,
  };

  return (
    <DashboardContext.Provider value={context}>
      <div
        className={`${styles.controls} min-h-dvh bg-background text-foreground ${collapsed ? "[--dashboard-sidebar-width:4rem]" : "[--dashboard-sidebar-width:14rem]"}`}
      >
        <div className="flex min-h-dvh">
          <aside
            id="dashboard-sidebar"
            className="sticky top-0 hidden h-dvh w-[var(--dashboard-sidebar-width)] shrink-0 overflow-hidden border-r bg-card motion-safe:transition-[width] motion-safe:duration-150 md:block"
          >
            <DashboardSidebar {...sidebarProps} collapsed={collapsed} onToggle={toggleSidebar} />
          </aside>

          <main
            className={`min-w-0 flex-1 ${page === "Conversations" ? "md:flex md:h-dvh md:flex-col md:overflow-hidden" : ""}`}
          >
            <header
              className={`${page === "Appearance" ? "relative" : "sticky top-0"} z-20 flex h-[52px] shrink-0 items-center gap-2 border-b bg-card px-2 md:px-5`}
            >
              <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
                <SheetTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    className="md:hidden"
                    aria-label="Open navigation"
                    aria-expanded={mobileNavOpen}
                  >
                    <Menu className="size-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent
                  onClick={closeOnLink}
                  side="left"
                  aria-describedby={undefined}
                  className={`${styles.controls} w-64 max-w-[90vw] gap-0 bg-card p-0 motion-reduce:transition-none`}
                  showCloseButton={false}
                >
                  <SheetHeader className="sr-only">
                    <SheetTitle>Navigation</SheetTitle>
                  </SheetHeader>
                  <DashboardSidebar {...sidebarProps} />
                </SheetContent>
              </Sheet>
              <p className="flex min-w-0 flex-1 items-center gap-1.5 text-sm font-semibold">
                {isBotDetailPage ? (
                  <span className="min-w-0 truncate text-xs font-normal text-muted-foreground">
                    Bots / {selectedBot?.name || "Bot"} /
                  </span>
                ) : (
                  <span className="sr-only">Dashboard / </span>
                )}
                <span className="max-w-full shrink-0 truncate">{currentPageLabel}</span>
              </p>
              <ThemeToggle
                size="icon-sm"
                menuClassName="max-md:[&_[role=menuitemradio]]:min-h-11"
              />
              <Avatar aria-hidden="true" className="mr-2 size-7 md:mr-0">
                <AvatarFallback className="bg-accent text-[11px] font-medium text-accent-foreground">
                  {account?.name?.trim().charAt(0).toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>
            </header>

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
