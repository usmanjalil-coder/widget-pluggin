"use client";

import styles from "@/components/dashboard/PanelStyles.module.css";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";
import ConversationsPanel from "../ConversationsPanel";
import PageHeader from "@/components/shared/PageHeader";
import { getConversation, listConversations, updateConversationStatus } from "@/lib/api/bots.api";
import { getDashboard } from "@/lib/api/dashboard.api";
import { getErrorMessage } from "@/lib/api-errors";
import { useDashboard } from "../dashboard-context";

const EMPTY = [];

function BotConversations({ botId, botsLoading, linkedConversationId }) {
  const client = useQueryClient();
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [range, setRange] = useState("all");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState(linkedConversationId);
  const { data: overview } = useQuery({
    queryKey: ["dashboard", "overview"],
    queryFn: ({ signal }) => getDashboard(signal),
    retry: false,
  });
  const monthlyUsage = overview?.usage?.conversations;
  const monthlyLimitReached = Number.isFinite(monthlyUsage?.limit) && monthlyUsage.used >= monthlyUsage.limit;

  useEffect(() => {
    const timer = setTimeout(() => setSearch(query.trim()), 300);
    return () => clearTimeout(timer);
  }, [query]);

  const listQuery = useQuery({
    queryKey: ["conversations", botId, page, search, status, range],
    queryFn: ({ signal }) => listConversations(botId, { page, search, status, range }, signal),
    enabled: Boolean(botId),
    placeholderData: keepPreviousData,
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: false,
  });
  const conversations = listQuery.data?.items ?? EMPTY;
  const activeId = selectedId;
  const detailQuery = useQuery({
    queryKey: ["conversation", botId, activeId],
    queryFn: ({ signal }) => getConversation(botId, activeId, signal),
    enabled: Boolean(botId && activeId),
    staleTime: 60_000,
    refetchOnWindowFocus: false,
    retry: false,
  });
  const statusMutation = useMutation({
    mutationFn: (value) => updateConversationStatus(botId, activeId, value),
    onSuccess: async (updated) => {
      client.setQueryData(["conversation", botId, activeId], (current) =>
        current ? { ...current, status: updated.status } : current,
      );
      await client.invalidateQueries({ queryKey: ["conversations", botId] });
    },
  });

  const changeConversationStatus = async (value) => {
    try {
      await statusMutation.mutateAsync(value);
      toast.success("Conversation status updated.");
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not update conversation status."));
    }
  };

  const selectConversation = (id) => {
    setSelectedId(id);
    if (linkedConversationId) {
      const url = new URL(window.location.href);
      url.searchParams.set("conversation", id);
      window.history.replaceState(window.history.state, "", url);
    }
  };
  const changeFilter = (setter) => (value) => {
    setter(value);
    setPage(1);
    setSelectedId(null);
  };
  const changePage = (value) => {
    setPage(value);
    setSelectedId(null);
  };
  const clearFilters = () => {
    setQuery("");
    setSearch("");
    setStatus("all");
    setRange("all");
    setPage(1);
    setSelectedId(null);
  };

  return (
    <div className={`${styles.surface} ${styles.collection} md:flex md:h-full md:min-h-0 md:flex-col md:pt-3 md:pb-4`}>
      <div className="mb-4 shrink-0">
        <PageHeader title="Conversations" description="Review chats and follow up with visitors." />
        {monthlyLimitReached && (
          <p role="status" className="mt-2 text-sm font-medium text-destructive">
            Limit reached · {monthlyUsage.used} of {monthlyUsage.limit} conversations this billing cycle
          </p>
        )}
      </div>
      <ConversationsPanel
        conversations={conversations}
        conversation={detailQuery.data ?? null}
        detailLoading={Boolean(activeId) && detailQuery.isPending}
        detailError={
          !detailQuery.data && detailQuery.error ? getErrorMessage(detailQuery.error, "Could not load this conversation.") : ""
        }
        onDetailRetry={detailQuery.refetch}
        onConversationStatusChange={changeConversationStatus}
        statusSaving={statusMutation.isPending}
        loading={listQuery.isPending}
        waitingForBot={botsLoading}
        refreshing={listQuery.isFetching && !listQuery.isPending}
        error={!listQuery.data && listQuery.error ? getErrorMessage(listQuery.error, "Could not load conversations.") : ""}
        onRetry={listQuery.refetch}
        botId={botId}
        selectedId={activeId}
        onSelect={selectConversation}
        query={query}
        onQueryChange={changeFilter(setQuery)}
        status={status}
        onStatusChange={changeFilter(setStatus)}
        range={range}
        onRangeChange={changeFilter(setRange)}
        onClearFilters={clearFilters}
        page={page}
        nextPage={listQuery.data?.nextPage}
        onPageChange={changePage}
      />
    </div>
  );
}

export default function ConversationsPage() {
  const { selectedBotId, botsLoading } = useDashboard();
  const linkedConversationId = useSearchParams().get("conversation");

  return (
    <BotConversations
      key={`${selectedBotId}:${linkedConversationId || ""}`}
      botId={selectedBotId}
      botsLoading={botsLoading}
      linkedConversationId={linkedConversationId}
    />
  );
}
