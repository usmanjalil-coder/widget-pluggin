"use client";

import PanelLoading from "@/components/shared/PanelLoading";
import styles from "@/components/dashboard/PanelStyles.module.css";
import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  FileText,
  FileUp,
  Globe,
  LoaderCircle,
  MoreHorizontal,
  Plus,
  RotateCw,
  Search,
  Trash2,
  Type,
} from "lucide-react";
import { toast } from "sonner";
import { Badge, Button, Card, EmptyState, Input } from "@/components/ui";
import PageHeader from "@/components/shared/PageHeader";
import StatCard from "@/components/shared/StatCard";
import { getErrorMessage, getFieldErrors, isPlanLimitError } from "@/lib/api-errors";
import StatusBadge from "@/components/bots/StatusBadge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tooltip } from "@/components/ui/tooltip";

const typeDetails = {
  file: { label: "File", icon: FileText },
  url: { label: "URL", icon: Globe },
  text: { label: "Text", icon: Type },
};

const sourceLink = (item) => {
  if (item.type !== "url") return null;
  try {
    const url = new URL(item.sourceUrl ?? item.name);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
};

function DocumentName({ item, Icon }) {
  const url = sourceLink(item);

  return (
    <div className="min-w-0">
      <div className="flex items-center gap-2 font-medium">
        <Icon className="size-4 shrink-0 text-primary" />
        <Tooltip content={item.name}>
          <span className="min-w-0 wrap-anywhere" tabIndex={0}>{item.name}</span>
        </Tooltip>
      </div>
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 block wrap-anywhere text-xs text-primary underline-offset-2 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {item.sourceUrl ?? item.name}
        </a>
      )}
    </div>
  );
}

const sourceSize = ({ size, chunks }) => size ?? `${chunks} chunks`;
const relativeTime = (value) => {
  const minutes = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 60000));
  if (minutes < 60) return minutes + "m ago";
  if (minutes < 1440) return Math.floor(minutes / 60) + "h ago";
  return Math.floor(minutes / 1440) + "d ago";
};

export default function KnowledgeBasePanel({
  documents,
  embedded,
  planLimits,
  stats,
  pagination,
  query,
  onSearchChange,
  status,
  onStatusChange,
  onPageChange,
  refreshing,
  loading,
  error,
  onReload,
  onAdd,
  onUpdate,
  onDelete,
}) {
  const [dialog, setDialog] = useState("");
  const [url, setUrl] = useState("");
  const [urlScope, setUrlScope] = useState("page");
  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);
  const [urlError, setUrlError] = useState("");
  const [duplicateSource, setDuplicateSource] = useState(null);
  const [fileError, setFileError] = useState("");
  const [planLimitedField, setPlanLimitedField] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const maxFileMb = planLimits?.maxFileSizeMb;
  const crawlingOn = planLimits?.websiteCrawling ?? false;
  const crawlPages = planLimits?.crawlMaxPages ?? null;
  const uploadQuota = planLimits?.fileUploads ?? null;
  const showSourceError = (field, error) => {
    const fallback = field === "file" ? "Could not upload this file." : "Could not import this URL.";
    const message = getFieldErrors(error)[field] || getErrorMessage(error, fallback);
    setPlanLimitedField(isPlanLimitError(error) ? field : "");
    if (field === "file") setFileError(message);
    else setUrlError(message);
  };

  const add = async (payload) => {
    if (saving) return;
    setPlanLimitedField("");
    if (payload.type === "url") {
      try {
        const parsed = new URL(payload.url);
        if (!["http:", "https:"].includes(parsed.protocol) || parsed.username || parsed.password) {
          throw new Error();
        }
      } catch {
        setUrlError("Enter a valid public HTTP or HTTPS page URL.");
        return;
      }
    }
    setUrlError("");
    setSaving(true);
    try {
      await onAdd(payload);
      setDialog("");
      setUrl("");
      setUrlScope("page");
      setFiles([]);
      toast.success("Source accepted. Check its status in Knowledge Base.");
    } catch (nextError) {
      showSourceError("url", nextError);
      const body = nextError.payload || nextError.response?.data || nextError.data;
      if (body?.responseCode === 409 && body.status === "ready") setDuplicateSource(body.source_id);
    } finally {
      setSaving(false);
    }
  };
  const actions = (compact = false) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button" disabled={waiting} variant={compact ? "secondary" : "primary"}>
          <Plus className="size-4" />
          Add content
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className={`${styles.surface} ${styles.overviewScale}`} align="end">
        <DropdownMenuItem onSelect={() => setDialog("url")}>
          <Globe />
          Website URL
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => setDialog("file")}>
          <FileUp />
          Upload files
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  const waiting = loading || Boolean(error);
  const retry = error ? onReload : undefined;

  return (
    <div className={`${styles.surface} ${styles.overviewScale} space-y-4`}>
      {!embedded && <PageHeader title="Knowledge Base" />}
      {(waiting || stats.sources > 0) && <>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              loadingLabel="Refreshing..."
              loading={!waiting && refreshing}
              type="button"
              variant="secondary"
              disabled={waiting || refreshing}
              onClick={() => void onReload()}
            >
              <RotateCw aria-hidden="true" className="size-4" />
              Refresh
            </Button>
            {actions()}
          </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          loading={loading}
          onRetry={retry}
          label="Sources"
          value={stats.sources}
          icon={FileText}
          description="All content sources"
        />
        <StatCard
          loading={loading}
          onRetry={retry}
          label="Ready"
          value={stats.ready}
          icon={Globe}
          description="Available to answer from"
        />
        <StatCard
          loading={loading}
          onRetry={retry}
          label="Needs attention"
          value={stats.needs_attention}
          icon={AlertCircle}
          description="Processing or failed"
        />
      </div>
      </>}
      {waiting || stats.sources > 0 ? (
        <>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                disabled={waiting}
                value={query}
                onChange={(event) => onSearchChange(event.target.value)}
                className="pl-9"
                placeholder="Search sources"
                aria-label="Search sources"
              />
            </div>
            <Select disabled={waiting} value={status} onValueChange={onStatusChange}>
              <SelectTrigger aria-label="Source status" className="w-full sm:w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className={styles.overviewScale}>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="ready">Ready</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Card className="min-w-0 overflow-hidden p-0 max-md:border-0 max-md:bg-transparent max-md:shadow-none" aria-busy={loading || refreshing}>
            <div className="hidden min-w-0 md:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Size / chunks</TableHead>
                    <TableHead>Updated</TableHead>
                    <TableHead>
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {documents.map((item) => {
                    const detail = typeDetails[item.type];
                    const Icon = detail.icon;
                    return (
                      <TableRow key={item.id}>
                        <TableCell className="min-w-44 max-w-72 whitespace-normal lg:max-w-96">
                          <DocumentName item={item} Icon={Icon} />
                        </TableCell>
                        <TableCell>
                          <Badge tone="default">{detail.label}</Badge>
                        </TableCell>
                        <TableCell>
                          {item.status === "processing" ? (
                            <Badge tone="info">
                              <LoaderCircle className="size-3 animate-spin motion-reduce:animate-none" />
                              Processing
                            </Badge>
                          ) : item.status === "failed" ? (
                            <div className="flex min-w-32 max-w-64 flex-col items-start gap-1 whitespace-normal">
                              <Badge tone="danger">Failed</Badge>
                              <p className="text-xs text-muted-foreground">
                                {item.error || "We could not read this source."}
                              </p>
                            </div>
                          ) : (
                            <StatusBadge status="ready" />
                          )}
                        </TableCell>
                        <TableCell>{sourceSize(item)}</TableCell>
                        <TableCell>
                          <Tooltip content={new Date(item.updatedAt).toLocaleString()}>
                            <span tabIndex={0}>{relativeTime(item.updatedAt)}</span>
                          </Tooltip>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label={"Actions for " + item.name}
                              >
                                <MoreHorizontal className="size-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className={`${styles.surface} ${styles.overviewScale}`} align="end">
                              {item.type === "url" && (
                                <DropdownMenuItem onSelect={() => void onUpdate(item.id, "resync")}>
                                  <RotateCw />
                                  Re-sync
                                </DropdownMenuItem>
                              )}
                              {item.status === "failed" && (
                                <DropdownMenuItem onSelect={() => void onUpdate(item.id, "retry")}>
                                  <RotateCw />
                                  Retry
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem
                                variant="destructive"
                                onSelect={() => setDeleteTarget(item)}
                              >
                                <Trash2 />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
            <div className="space-y-4 md:hidden">
              {documents.map((item) => {
                const detail = typeDetails[item.type];
                const Icon = detail.icon;
                return (
                  <Card key={item.id} className="flex min-w-0 flex-col gap-4 p-4">
                    <div className="min-w-0">
                      <DocumentName item={item} Icon={Icon} />
                      <div className="min-w-0 pl-6">
                        <p className="mt-1 text-xs text-muted-foreground">
                          {detail.label} · {sourceSize(item)} · {relativeTime(item.updatedAt)}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {item.status === "processing" ? (
                        <Badge tone="info">
                          <LoaderCircle className="size-3 animate-spin motion-reduce:animate-none" />
                          Processing
                        </Badge>
                      ) : item.status === "failed" ? (
                        <Badge tone="danger">Failed</Badge>
                      ) : (
                        <StatusBadge status="ready" />
                      )}
                      <div className="flex items-center gap-1">
                        {item.status === "failed" && item.type !== "file" && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => void onUpdate(item.id, "retry")}
                          >
                            Retry
                          </Button>
                        )}
                        <Button size="sm" variant="ghost" onClick={() => setDeleteTarget(item)}>
                          Delete
                        </Button>
                      </div>
                    </div>
                    {item.status === "failed" && (
                      <p className="text-xs text-muted-foreground">
                        {item.error || "We could not read this source."}
                      </p>
                    )}
                  </Card>
                );
              })}
            </div>
            {waiting && <PanelLoading inline className="min-h-72" onRetry={retry} />}
          </Card>
          {!waiting && <>
          <div
            className="flex flex-wrap items-center justify-between gap-3"
            aria-label="Source pagination"
          >
            <p className="text-sm text-muted-foreground" role="status">
              {refreshing
                ? "Updating sources..."
                : `Showing ${pagination?.from ?? 0}-${pagination?.to ?? 0} of ${pagination?.total ?? 0}`}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                disabled={refreshing || !pagination || pagination.current_page <= 1}
                onClick={() => onPageChange(pagination.current_page - 1)}
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground">
                Page {pagination?.current_page ?? 1} of {pagination?.last_page ?? 1}
              </span>
              <Button
                variant="secondary"
                size="sm"
                disabled={
                  refreshing || !pagination || pagination.current_page >= pagination.last_page
                }
                onClick={() => onPageChange(pagination.current_page + 1)}
              >
                Next
              </Button>
            </div>
          </div>
          {!documents.length && (
            <EmptyState className={styles.empty} title="No matching sources" body="Try another search or status filter." />
          )}
          </>}
        </>
      ) : (
        <EmptyState className={styles.empty}
          title="No knowledge added yet"
          body="Add a website or upload a file so your assistant can answer from real content."
          action={<div className="flex flex-wrap justify-center gap-2">{actions(true)}</div>}
        />
      )}

      <Dialog
        open={Boolean(dialog)}
        onOpenChange={(open) => {
          if (!open && !saving) {
            setDialog("");
            setUrlError("");
            setFileError("");
            setFiles([]);
            setDragging(false);
          }
        }}
      >
        <DialogContent className={`${styles.surface} ${styles.overviewScale}`}>
          <DialogHeader>
            <DialogTitle>{dialog === "url" ? "Import website" : "Upload files"}</DialogTitle>
            <DialogDescription>
              {dialog === "url"
                ? crawlingOn
                  ? "Choose a single page or discover pages across this website. Processing runs in the background."
                  : "Import a single page from this website. Processing runs in the background."
                : maxFileMb == null
                  ? "Upload PDF, DOCX, or UTF-8 TXT files."
                  : `Upload PDF, DOCX, or UTF-8 TXT files, up to ${maxFileMb} MB each.`}
            </DialogDescription>
          </DialogHeader>
          {dialog === "url" && (
            <form
              id="import-url-form"
              className="space-y-2"
              onSubmit={(event) => {
                event.preventDefault();
                if (!saving) void add({ type: "url", url: url.trim(), scope: urlScope });
              }}
            >
              <fieldset className="space-y-2">
                <legend className="text-sm font-medium">Import scope</legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {[
                    { value: "page", title: "Single page", description: "Only this URL" },
                    {
                      value: "site",
                      title: "Website",
                      description: crawlingOn
                        ? crawlPages
                          ? `Up to ${crawlPages} pages linked from this URL`
                          : "Pages linked from this URL"
                        : "Upgrade to crawl your website",
                      disabled: !crawlingOn,
                    },
                  ].map((option) => {
                    const disabled = option.disabled || saving;
                    const selected = urlScope === option.value && !option.disabled;
                    return (
                      <label
                        key={option.value}
                        className={`flex gap-3 rounded-lg border p-3 ${selected ? "border-primary bg-primary/5" : "border-border"} ${disabled ? "cursor-not-allowed bg-muted" : "cursor-pointer"}`}
                      >
                        <input
                          type="radio"
                          name="scope"
                          value={option.value}
                          checked={selected}
                          onChange={() => setUrlScope(option.value)}
                          disabled={disabled}
                          className="accent-primary"
                        />
                        <span>
                          <span className="block text-sm font-medium">{option.title}</span>
                          <span className="text-xs text-muted-foreground">{option.description}</span>
                          {option.value === "site" && !crawlingOn && (
                            <Button asChild variant="link" className="mt-1">
                              <Link href="/dashboard/billing">Upgrade to crawl your website</Link>
                            </Button>
                          )}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              <label htmlFor="knowledge-url" className="block pt-2 text-sm font-medium">
                Website URL
              </label>
              <Input
                id="knowledge-url"
                value={url}
                onChange={(event) => {
                  setUrl(event.target.value);
                  setUrlError("");
                  setDuplicateSource(null);
                }}
                placeholder="https://example.com/about"
                type="url"
                maxLength={2048}
                required
                disabled={saving}
                aria-invalid={Boolean(urlError)}
                aria-describedby={urlError ? "knowledge-url-error" : undefined}
              />
              {urlError && (
                <div className="flex items-center justify-between gap-3">
                  <p id="knowledge-url-error" role="alert" className="min-w-0 text-sm text-destructive">
                    {urlError} {planLimitedField === "url" && <Link href="/dashboard/billing" className="underline">Upgrade</Link>}
                  </p>
                  {duplicateSource && (
                    <Button
                      type="button"
                      variant="secondary"
                      className="shrink-0"
                      disabled={saving}
                      onClick={async () => {
                        if (saving) return;
                        setSaving(true);
                        try {
                          const succeeded = await onUpdate(duplicateSource, "resync");
                          if (succeeded) {
                            setDialog("");
                            setUrl("");
                            setUrlScope("page");
                            setUrlError("");
                            setDuplicateSource(null);
                          }
                        } finally {
                          setSaving(false);
                        }
                      }}
                    >
                      {saving ? "Re-crawling…" : "Re-crawl"}
                    </Button>
                  )}
                </div>
              )}
            </form>
          )}
          {dialog === "file" && (
            <div className="space-y-4">
              <label
                className={`flex cursor-pointer flex-col items-center rounded-lg border p-5 focus-within:ring-2 focus-within:ring-ring text-center ${dragging ? "border-primary bg-primary/5" : "border-border bg-muted/30"}`}
                onDragOver={(event) => {
                  event.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(event) => {
                  event.preventDefault();
                  setDragging(false);
                  setFileError("");
                  setFiles((current) => [...current, ...Array.from(event.dataTransfer.files)]);
                }}
              >
                <FileUp className="size-6 text-primary" />
                <span className="mt-3 text-sm font-medium">Drop files here or choose files</span>
                <span className="mt-1 text-xs text-muted-foreground">
                  PDF, DOCX, TXT{maxFileMb != null && ` · max ${maxFileMb} MB each`}
                </span>
                <input
                  className="sr-only"
                  type="file"
                  aria-invalid={Boolean(fileError)}
                  aria-describedby={fileError ? "knowledge-file-error" : undefined}
                  multiple
                  accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
                  onChange={(event) => {
                    setFileError("");
                    setFiles((current) => [...current, ...Array.from(event.target.files || [])]);
                    event.target.value = "";
                  }}
                />
              </label>
              {fileError && (
                <div id="knowledge-file-error" role="alert" className="text-sm text-destructive">
                  {fileError} {planLimitedField === "file" && <Link href="/dashboard/billing" className="underline">Upgrade</Link>}
                </div>
              )}
              {uploadQuota && (
                <p className="text-xs text-muted-foreground">
                  {uploadQuota.used} of {uploadQuota.limit} uploads used this billing cycle
                </p>
              )}
              {files.map((file, index) => (
                <div
                  key={`${file.name}-${index}`}
                  className="flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm"
                >
                  <span className="min-w-0 wrap-anywhere">
                    {file.name} · {Math.ceil(file.size / 1024)} KB
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() =>
                      setFiles((current) => current.filter((_, position) => position !== index))
                    }
                  >
                    Remove
                  </Button>
                </div>
              ))}
            </div>
          )}
          <DialogFooter equalActions>
            <Button
              type="button"
              variant="secondary"
              disabled={saving}
              onClick={() => {
                setDialog("");
                setUrlError("");
                setFileError("");
                setFiles([]);
              }}
            >
              Cancel
            </Button>
            <Button
              size="md"
              loadingLabel="Adding..."
              loading={saving}
              type={dialog === "url" ? "submit" : "button"}
              form={dialog === "url" ? "import-url-form" : undefined}
              onClick={
                dialog === "file"
                  ? async () => {
                      if (!files.length) return;
                      setFileError("");
                      setPlanLimitedField("");
                      for (const file of files) {
                        if (
                          !/\.(pdf|docx|txt)$/i.test(file.name) ||
                          file.size === 0
                        ) {
                          setFileError(
                            `${file.name}: choose a non-empty PDF, DOCX, or TXT file.`,
                          );
                          return;
                        }
                      }
                      setSaving(true);
                      try {
                        for (const [index, file] of files.entries()) {
                          const data = new FormData();
                          data.set("type", "file");
                          data.set("file", file);
                          try {
                            await onAdd(data);
                          } catch (error) {
                            setFiles(files.slice(index));
                            throw error;
                          }
                        }
                        setFiles([]);
                        setDialog("");
                        toast.success("Files accepted for processing.");
                      } catch (error) {
                        showSourceError("file", error);
                      } finally {
                        setSaving(false);
                      }
                    }
                  : undefined
              }
              disabled={saving || (dialog === "url" ? !url.trim() : !files.length)}
            >
              {dialog === "url" ? "Import" : "Upload files"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) {
            setDeleteTarget(null);
            setDeleteError("");
          }
        }}
      >
        <DialogContent className={`${styles.surface} ${styles.overviewScale}`}>
          <DialogHeader>
            <DialogTitle>Delete source?</DialogTitle>
            <DialogDescription>
              This removes {deleteTarget?.name} from this assistant.
            </DialogDescription>
          </DialogHeader>
          {deleteError && (
            <p
              role="alert"
              className="rounded-lg border border-destructive/20 bg-destructive-bg px-3 py-2 text-sm text-destructive"
            >
              {deleteError}
            </p>
          )}
          <DialogFooter equalActions>
            <Button variant="secondary" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button
              size="md"
              loading={saving}
              variant="destructive"
              disabled={saving || refreshing}
              onClick={async () => {
                try {
                  setSaving(true);
                  setDeleteError("");
                  await onDelete(deleteTarget.id);
                  setDeleteTarget(null);
                  toast.success("Source deleted.");
                } catch (error) {
                  setDeleteError(getErrorMessage(error, "Could not delete this source."));
                } finally {
                  setSaving(false);
                }
              }}
            >
              Delete source
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
