"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button, Card, EmptyState } from "@/components/ui";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PanelLoading from "@/components/shared/PanelLoading";
import { apiDocsBaseUrl, buildCurlExample } from "@/content/apiDocs";
import { dashboardInstallGuides } from "@/content/widgetDocs";
import { getWidgetSnippet } from "@/lib/widget-script-url";
import { getBot } from "@/lib/api/bots.api";
import { botQueryKey } from "@/lib/query-client";
import { domainHelp } from "./domain-help";

const endpoint = apiDocsBaseUrl + "/api/v1/public/chat";
const heading = "text-[15px] font-semibold leading-[22px] tracking-tight";
const helper = "text-[13px] leading-[18px] text-muted-foreground";
const developerLinks = ["/docs/widget/javascript-api", "/docs/api"];

function CopyButton({ text, label, snippet = false, secondary = false }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Copy failed. Select the text and copy it manually.");
    }
  }

  return (
    <Button
      type="button"
      variant={secondary ? "secondary" : "primary"}
      onClick={copy}
      aria-label={label}
      className={snippet ? "max-sm:w-full" : undefined}
    >
      {copied ? <Check aria-hidden="true" /> : snippet && <Copy aria-hidden="true" />}
      <span aria-live="polite">
        {copied ? (
          "Copied"
        ) : snippet ? (
          <>
            Copy<span className="sm:hidden"> snippet</span>
          </>
        ) : (
          label
        )}
      </span>
    </Button>
  );
}

function Guides({ api }) {
  return (
    <Card className="space-y-4 p-4 md:p-5">
      <header>
        <h2 className={heading}>Guides</h2>
        {!api && <p className={helper + " mt-1 max-sm:hidden"}>Step-by-step setup instructions and developer references.</p>}
      </header>
      <div className="grid gap-2 md:grid-cols-2 md:gap-3">
        {dashboardInstallGuides.map(({ href, label, description }) => {
          const developer = developerLinks.includes(href);
          if (api && !developer) return null;
          return (
            <Link key={href} href={href}
              className={`flex min-h-11 items-center justify-between gap-4 rounded-lg border bg-muted px-3 py-2 hover:border-muted-foreground motion-safe:transition-colors md:p-4 ${!api && developer ? "max-sm:hidden" : ""}`}>
              <div>
                <h3 className="text-sm font-semibold">{label}</h3>
                <p className={helper + " mt-1 max-sm:hidden"}>{description}</p>
              </div>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            </Link>
          );
        })}
      </div>
    </Card>
  );
}

function ApiInstructions({ botId }) {
  const example = buildCurlExample({ botId, includeConversationId: false });
  return (
    <TabsContent value="api" className="min-w-0 space-y-3">
      <div className="flex items-center justify-between gap-3 rounded-lg border bg-muted px-3 py-2 sm:px-4">
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted-foreground">Bot ID</p>
          <code className="break-all text-sm">{botId}</code>
        </div>
        <CopyButton text={botId} label="Copy ID" secondary />
      </div>
      <div className="flex items-center justify-between gap-3 rounded-lg border bg-muted px-3 py-2 sm:px-4">
        <code className="min-w-0 break-all text-[13px]">POST {endpoint}</code>
        <CopyButton text={endpoint} label="Copy URL" />
      </div>
      <p className={helper}>Keep your API key on the server. Never include it in browser or client-side code.</p>
      <div className="flex flex-wrap items-start justify-between gap-x-4">
        <details className="min-w-0 flex-1 basis-48">
          <summary className="min-h-11 cursor-pointer py-3 text-[13px] font-medium text-primary md:min-h-8 md:py-1.5">
            cURL example
          </summary>
          <div className="space-y-2 rounded-lg border bg-muted p-3">
            <pre className="whitespace-pre-wrap break-all text-xs leading-5"><code>{example}</code></pre>
            <CopyButton text={example} label="Copy cURL" secondary />
          </div>
        </details>
        <Button asChild variant="link">
          <Link href="/dashboard/account#api-keys">
            Manage API keys <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </Button>
      </div>
    </TabsContent>
  );
}

export default function InstallPanel({ selectedBotId }) {
  const [method, setMethod] = useState("widget");
  const { data: bot, isPending, refetch } = useQuery({
    queryKey: botQueryKey(selectedBotId),
    queryFn: () => getBot(selectedBotId),
    enabled: Boolean(selectedBotId),
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: false,
  });
  const api = method === "api";
  const botId = String(bot?.public_id || selectedBotId || "").replace(/[^a-zA-Z0-9_-]/g, "");
  const snippet = bot && botId ? getWidgetSnippet(botId) : "";
  const hasDomains = bot?.settings?.allowedDomains?.length > 0;

  if (!selectedBotId || !botId) {
    return <EmptyState title="No bot selected" action={<Button asChild>
      <Link href="/dashboard/bots">View bots</Link>
    </Button>} />;
  }

  return (
    <div className="min-w-0 space-y-4 [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-primary">
      <Card aria-busy={isPending} className="min-w-0 p-4 md:p-5">
          <Tabs value={method} onValueChange={setMethod} className="min-w-0 gap-4">
            <header className="flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0 flex-1 basis-80 max-sm:sr-only">
                <h2 className={heading}>{api ? "Chat API" : "Embed code"}</h2>
                <p className={helper + " mt-1"}>
                  {api ? "Send messages server-to-server using your Bot ID and SSE streaming endpoint."
                    : <>Paste this snippet before the closing <code>&lt;/body&gt;</code> tag. The <code>defer</code> attribute prevents blocking page load.</>}
                </p>
              </div>
              <TabsList aria-label="Install method" className="w-full border p-0.5 group-data-[orientation=horizontal]/tabs:h-auto sm:w-fit [&_[aria-selected=true]]:bg-card! [&_[aria-selected=true]]:text-foreground!">
                <TabsTrigger value="widget" className="h-auto motion-reduce:transition-none">Widget snippet</TabsTrigger>
                <TabsTrigger value="api" className="h-auto motion-reduce:transition-none">API</TabsTrigger>
              </TabsList>
            </header>
            <TabsContent value="widget" className="min-w-0 space-y-4">
              {!bot ? <PanelLoading inline className="min-h-16" onRetry={isPending ? undefined : refetch} /> :
              <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:rounded-lg sm:border sm:bg-muted sm:px-4 sm:py-2">
                <code tabIndex={0} aria-label="Widget embed code"
                  className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap text-[13px] leading-6 max-sm:rounded-lg max-sm:border max-sm:bg-muted max-sm:p-2">
                  {snippet}
                </code>
                <CopyButton text={snippet} label="Copy snippet" snippet />
              </div>}
              <div className="flex flex-wrap items-center justify-between gap-x-4 border-t pt-2">
                <p className="min-w-0 flex-1 basis-96 text-xs leading-5 text-muted-foreground">
                  {!bot ? null : hasDomains ? "Only listed hostnames can load the widget. Add www and other subdomains separately." : domainHelp}
                </p>
                <Button asChild variant="link">
                  <Link
                    href={
                      "/dashboard/bots/" + encodeURIComponent(botId) + "?tab=settings#sec-domains"
                    }
                  >
                    Manage allowed domains <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </TabsContent>
            {bot ? <ApiInstructions botId={botId} /> : (
              <TabsContent value="api">
                <PanelLoading inline className="min-h-40" onRetry={isPending ? undefined : refetch} />
              </TabsContent>
            )}
          </Tabs>
      </Card>
      <Guides api={api} />
    </div>
  );
}
