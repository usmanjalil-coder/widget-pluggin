"use client";

import { useCallback, useEffect, useState } from "react";
import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import KnowledgeBasePanel from "../KnowledgeBasePanel";
import { listDocuments, addDocument, updateDocument, deleteDocument } from "@/lib/api/bots.api";
import { getErrorMessage } from "@/lib/api-errors";
import { useDashboard } from "../dashboard-context";
import usePlanLimits from "../usePlanLimits";

const EMPTY = [];
const EMPTY_STATS = { sources: 0, ready: 0, needs_attention: 0 };

function BotKnowledge({ botId, embedded, waitingForBot }) {
  const client = useQueryClient();
  const planLimits = usePlanLimits();
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ page: 1, per_page: 10, search: "", status: "all" });

  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters((current) =>
        current.search === search.trim() ? current : { ...current, search: search.trim(), page: 1 },
      );
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  const query = useQuery({
    queryKey: ["documents", botId, filters],
    queryFn: ({ signal }) => listDocuments(botId, filters, signal),
    enabled: Boolean(botId),
    placeholderData: keepPreviousData,
    staleTime: 30000,
    retry: false,
    refetchOnWindowFocus: false,
    refetchInterval: false,
  });
  const invalidate = useCallback(
    () => client.invalidateQueries({ queryKey: ["documents", botId] }),
    [client, botId],
  );
  const onAdd = useCallback(
    async (payload) => {
      await addDocument(botId, payload);
      setSearch("");
      setFilters((current) => ({ ...current, search: "", status: "all", page: 1 }));
      await invalidate();
    },
    [botId, invalidate],
  );
  const onUpdate = useCallback(
    async (documentId, action) => {
      try {
        await updateDocument(botId, documentId, action);
        await invalidate();
        toast.success(action === "retry" ? "Source retry started." : "Source re-sync started.");
        return true;
      } catch (error) {
        toast.error(getErrorMessage(error, "Could not update this source."));
        return false;
      }
    },
    [botId, invalidate],
  );
  const onDelete = useCallback(
    async (documentId) => {
      await deleteDocument(botId, documentId);
      if (query.data?.data.length === 1 && filters.page > 1) {
        setFilters((current) => ({ ...current, page: current.page - 1 }));
      }
      await invalidate();
    },
    [botId, filters.page, query.data, invalidate],
  );
  const onStatusChange = useCallback((status) => {
    setFilters((current) => ({ ...current, status, page: 1 }));
  }, []);
  const onPageChange = useCallback((page) => {
    setFilters((current) => ({ ...current, page }));
  }, []);

  return (
    <KnowledgeBasePanel
      embedded={embedded}
      planLimits={planLimits}
      documents={query.data?.data ?? EMPTY}
      stats={query.data?.stats ?? EMPTY_STATS}
      pagination={query.data}
      query={search}
      onSearchChange={setSearch}
      status={filters.status}
      onStatusChange={onStatusChange}
      onPageChange={onPageChange}
      refreshing={query.isFetching}
      loading={botId ? query.isPending : waitingForBot}
      error={!query.data && query.error ? getErrorMessage(query.error, "Could not load knowledge sources.") : ""}
      onReload={query.refetch}
      onAdd={onAdd}
      onUpdate={onUpdate}
      onDelete={onDelete}
    />
  );
}

export default function KnowledgePage({ embedded = false }) {
  const { selectedBotId, botsLoading } = useDashboard();
  return <BotKnowledge waitingForBot={botsLoading} embedded={embedded} key={selectedBotId} botId={selectedBotId} />;
}
