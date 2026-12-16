"use client";

import styles from "./PanelStyles.module.css";
import { memo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  X,
  CreditCard,
  LayoutDashboard,
  MessageSquare,
  Settings2,
  Sparkles,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import BotSwitcher from "@/components/bots/BotSwitcher";
import Logo from "@/components/brand/Logo";
import { SheetClose } from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { endAuthSession } from "@/lib/api/auth.api";

const navItems = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard, group: "Menu" },
  { label: "Bots", href: "/dashboard/bots", icon: Sparkles, group: "Menu" },
  {
    label: "Conversations",
    href: "/dashboard/conversations",
    icon: MessageSquare,
    group: "Menu",
  },
  { label: "Leads", href: "/dashboard/leads", icon: Users, group: "Menu" },
  {
    label: "Knowledge Base",
    href: "/dashboard/knowledge",
    icon: BookOpen,
    group: "Menu",
  },
  { label: "Usage & Billing", href: "/dashboard/billing", icon: CreditCard, group: "Manage" },
  { label: "Settings", href: "/dashboard/account", icon: Settings2, group: "Manage" },
];

function Hint({ label, children }) {
  if (!label) return children;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="right" sideOffset={10}>
        {label}
      </TooltipContent>
    </Tooltip>
  );
}

function DashboardSidebar({
  collapsed = false,
  onToggle,
  bots,
  selectedBotId,
  selectBot,
  openCreateFromSwitcher,
  viewAllBots,
  page,
  tabFromQuery,
  account,
  onNavigate,
}) {
  const router = useRouter();
  const toggleLabel = collapsed ? "Expand sidebar" : "Collapse sidebar";
  const name = account?.name?.trim() || "Account";
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const activePage =
    page === "Appearance" ? (tabFromQuery === "knowledge" ? "Knowledge Base" : "Bots") : page;

  return (
    <div className="flex h-full min-h-0 flex-col text-foreground">
      <div
        className={cn(
          "flex min-h-0 flex-1 flex-col gap-4 overflow-x-hidden overflow-y-auto p-2",
          collapsed && "[scrollbar-width:none]",
        )}
      >
        <div
          className={cn(
            "flex h-11 shrink-0 items-center justify-between pl-2 md:h-9 md:pr-2",
            collapsed && "justify-center px-0 md:pr-0",
          )}
        >
          {!collapsed && (
            <Logo
              size={26}
              alignIconLeft
              className="gap-1.5 [&>span]:text-[15px] [&>span]:font-semibold"
            />
          )}
          {onToggle ? (
            <Hint label={toggleLabel}>
              <Button
                type="button"
                size="icon-sm"
                variant="ghost"
                aria-label={toggleLabel}
                aria-expanded={!collapsed}
                aria-controls="dashboard-sidebar"
                onClick={onToggle}
              >
                {collapsed ? (
                  <PanelLeftOpen className="size-4" />
                ) : (
                  <PanelLeftClose className="size-4" />
                )}
              </Button>
            </Hint>
          ) : (
            <SheetClose asChild>
              <Button type="button" size="icon-sm" variant="ghost" aria-label="Close navigation">
                <X className="size-4" />
              </Button>
            </SheetClose>
          )}
        </div>
        <BotSwitcher
          bots={bots}
          selectedId={selectedBotId}
          onSelect={selectBot}
          onCreate={openCreateFromSwitcher}
          onViewAll={viewAllBots}
          collapsed={collapsed}
        />
        <nav aria-label="Main navigation" className="space-y-4">
          {["Menu", "Manage"].map((group) => (
            <div
              key={group}
              className={cn("space-y-1", collapsed && group === "Manage" && "border-t pt-4")}
            >
              <p
                className={
                  collapsed
                    ? "sr-only"
                    : "px-2 py-1 text-[11px] leading-4 font-medium tracking-wide text-muted-foreground uppercase"
                }
              >
                {group}
              </p>
              {navItems
                .filter((item) => item.group === group)
                .map(({ icon: Icon, href, label }) => {
                  const active = label === activePage;
                  return (
                    <Hint key={href} label={collapsed && label}>
                      <Link
                        href={href}
                        aria-current={active ? "page" : undefined}
                        onClick={onNavigate}
                        className={cn(
                          "flex min-h-11 items-center gap-2 rounded-lg p-2 text-sm whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset motion-safe:transition-colors md:min-h-9",
                          collapsed && "justify-center",
                          active
                            ? "bg-sidebar-accent text-xs font-medium text-sidebar-accent-foreground"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground",
                        )}
                      >
                        <Icon
                          aria-hidden="true"
                          className={cn("size-[18px] shrink-0", active && "text-primary")}
                        />
                        <span className={collapsed ? "sr-only" : "truncate"}>{label}</span>
                      </Link>
                    </Hint>
                  );
                })}
            </div>
          ))}
        </nav>
      </div>
      {/* Leave the bottom-left Next.js dev indicator clear of the account trigger. */}
      <div className="flex shrink-0 justify-center border-t p-2">
        <DropdownMenu>
          <Hint label={collapsed && name + " · Account menu"}>
            <DropdownMenuTrigger asChild>
              <Button
                size={collapsed ? "icon-sm" : "sm"}
                type="button"
                variant="ghost"
                aria-label={name + ", Account menu"}
                className={collapsed ? undefined : "w-full justify-start py-0!"}
              >
                <Avatar className="size-7">
                  <AvatarFallback className="text-[11px] font-medium text-foreground">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                {!collapsed && (
                  <>
                    <span className="min-w-0 flex-1 text-left">
                      <span className="block truncate text-xs leading-[15px] font-medium">{name}</span>
                      <span className="block text-[11px] leading-[15px] font-normal text-muted-foreground">
                        Account menu
                      </span>
                    </span>
                    <ChevronRight className="size-4 text-muted-foreground" />
                  </>
                )}
              </Button>
            </DropdownMenuTrigger>
          </Hint>
          <DropdownMenuContent
            align="start"
            side={collapsed ? "right" : "top"}
            className={`${styles.accountMenu} w-48 rounded-xl border-border bg-card p-1`}
          >
            <DropdownMenuItem asChild>
              <Link href="/dashboard/account" onClick={onNavigate}>
                Account settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={async () => {
                await endAuthSession();
                router.replace("/login");
              }}
            >
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

export default memo(DashboardSidebar);
