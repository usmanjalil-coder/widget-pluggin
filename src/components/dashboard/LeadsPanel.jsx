"use client";

import styles from "@/components/dashboard/PanelStyles.module.css";
import PanelLoading, { LoadingValue } from "@/components/shared/PanelLoading";
import { useId, useRef, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Mail,
  Loader2,
  MoreHorizontal,
  Phone,
  Search,
} from "lucide-react";
import { Button, Card, EmptyState, Input, Textarea } from "@/components/ui";
import { getErrorMessage } from "@/lib/api-errors";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tooltip } from "@/components/ui/tooltip";

function LeadNotes({ lead, onSave }) {
  const fieldId = useId();
  const [draft, setDraft] = useState(lead.notes ?? "");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const length = Array.from(draft).length;
  const limit = 1000;

  const save = async () => {
    setSaving(true);
    setSaved(false);
    setError("");
    try {
      const notes = await onSave(lead.id, draft.trim() || null);
      setDraft(notes ?? "");
      setSaved(true);
    } catch (failure) {
      setError(getErrorMessage(failure, "Could not save notes. Try again."));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-2">
      <label htmlFor={fieldId} className="text-xs font-medium text-muted-foreground">Notes</label>
      <Textarea
        id={fieldId}
        value={draft}
        rows={4}
        maxLength={limit * 2}
        className="text-base md:text-sm"
        readOnly={saving}
        aria-invalid={Boolean(error)}
        aria-describedby={error || length >= 900 ? fieldId + "-feedback" : undefined}
        onChange={(event) => {
          setDraft(Array.from(event.target.value).slice(0, limit).join(""));
          setSaved(false);
          setError("");
        }}
      />
      <div id={fieldId + "-feedback"}>
        {length >= 900 && <p className="text-xs text-muted-foreground">{length} / {limit}</p>}
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      </div>
      <div className="flex items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={saving || draft.trim() === (lead.notes ?? "")}
          onClick={save}
        >
          {saving ? "Saving…" : "Save"}
        </Button>
        <span role="status" className="text-xs text-muted-foreground">{saved ? "Saved" : ""}</span>
      </div>
    </div>
  );
}

const statuses = ["all", "new", "confirmed", "done"];
const relativeTime = (value, now) => {
  const days = Math.max(0, Math.floor((now - new Date(value).getTime()) / 86400000));
  return days === 0 ? "Today" : days === 1 ? "Yesterday" : `${days}d ago`;
};
const fullDate = (value) => value ? new Date(value).toLocaleString() : "";
const shortDate = (value) => value ? new Date(value).toLocaleString(undefined, {
  month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit",
}) : "";
const preferredDate = (value) => {
  if (!value) return { label: "Preferred date", value: "—" };
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value);
  const date = new Date(dateOnly ? `${value}T00:00:00` : value);
  if (Number.isNaN(date.getTime())) return { label: "Preferred time", value };
  return {
    label: dateOnly ? "Preferred date" : "Preferred time",
    value: date.toLocaleString(undefined, {
      month: "short", day: "numeric", year: "numeric",
      ...(!dateOnly ? { hour: "numeric", minute: "2-digit" } : {}),
    }),
  };
};
const sourceLabel = (value) => value === "widget" ? "Chat widget" : value
  ? value.charAt(0).toUpperCase() + value.slice(1) : "—";
const escapeCsv = (value) =>
  `"${String(value ?? "")
    .replace(/^(\s*[=+@-])/, "'$1")
    .replaceAll('"', '""')}"`;

function Contact({ lead }) {
  if (!lead.email && !lead.phone) {
    return <span className="text-sm text-muted-foreground">No contact info</span>;
  }
  return <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-muted-foreground lg:[&_svg]:hidden">
    {lead.email && <a href={`mailto:${lead.email}`}
      className="flex items-center gap-1.5 break-all hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <Mail className="size-3.5 shrink-0" aria-hidden="true" />{lead.email}
    </a>}
    {lead.email && lead.phone && <span aria-hidden="true" className="hidden lg:inline">·</span>}
    {lead.phone && <a href={`tel:${lead.phone}`}
      className="flex items-center gap-1.5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <Phone className="size-3.5 shrink-0" aria-hidden="true" />{lead.phone}
    </a>}
  </div>;
}

function LeadName({ lead }) {
  return <span className={lead.status === "new" ? "inline-flex items-center gap-2 font-semibold" : "font-medium"}>
    {lead.status === "new" && <span className="size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />}
    {lead.name}
  </span>;
}

function StatusSelect({ lead, onChange, saving }) {
  return (
    <div className="w-full min-w-32 max-w-full" data-no-row-click>
      <NativeSelect
        value={lead.status}
        onChange={(event) => onChange(lead.id, event.target.value)}
        disabled={saving}
        aria-label={`Status for ${lead.name}`}
        size="sm"
        className="w-full cursor-pointer capitalize bg-card font-medium"
      >
        {statuses.slice(1).map((status) => (
          <NativeSelectOption key={status} value={status}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </div>
  );
}

export default function LeadsPanel({
  leadCaptureEnabled = true,
  installHref,
  leads,
  counts,
  pagination,
  loading,
  refreshing,
  error,
  onRetry,
  query,
  onQueryChange,
  status,
  onFilterChange,
  page,
  onPageChange,
  selectedId,
  onSelect,
  onClose,
  selected,
  detailLoading,
  detailError,
  onDetailRetry,
  onStatusChange,
  onSaveNotes,
  onExport,
}) {
  const [now] = useState(() => Date.now());
  const [savingId, setSavingId] = useState(null);
  const [exporting, setExporting] = useState(false);
  const returnFocusRef = useRef(null);
  const openLead = (id, event) => {
    returnFocusRef.current = event.currentTarget;
    onSelect(id);
  };
  const selectedSummary = leads.find((lead) => lead.id === selectedId);
  const selectedCreatedAt = selectedSummary?.createdAt;
  const appointment = preferredDate(selected?.preferredTime);
  const pages = pagination?.pages ?? 1;
  const setLeadStatus = async (id, value) => {
    setSavingId(id);
    try {
      await onStatusChange(id, value);
    } finally {
      setSavingId(null);
    }
  };
  const exportCsv = async () => {
    setExporting(true);
    try {
      const exported = await onExport();
      const rows = [
        ["Name", "Email", "Phone", "Interest", "Status", "Created"],
        ...exported.map((lead) => [
          lead.name,
          lead.email,
          lead.phone,
          lead.interest,
          lead.status,
          lead.createdAt,
        ]),
      ];
      const blob = new Blob([rows.map((row) => row.map(escapeCsv).join(",")).join("\r\n")], {
        type: "text/csv;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "leads.csv";
      anchor.click();
      URL.revokeObjectURL(url);
    } catch (requestError) {
      toast.error(getErrorMessage(requestError, "Could not export leads."));
    } finally {
      setExporting(false);
    }
  };

  const waiting = loading || Boolean(error);
  if (!waiting && !leads.length && !query && status === "all" && page === 1 && !counts?.all)
    return (
      <EmptyState
        className={styles.empty}
        title="No leads yet"
        body="Leads captured by your bot will appear here."
        action={<Button asChild>
          <Link href={installHref}>Open Install</Link>
        </Button>}
      />
    );

  return (
    <>
      <Card aria-busy={loading} className="min-w-0 overflow-hidden rounded-xl p-0 shadow-none">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4">
          <div className="relative w-full md:min-w-48 md:max-w-xs md:flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              disabled={waiting}
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              aria-label="Search leads"
              placeholder="Search leads"
              className="pl-9"
            />
          </div>
          <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2">
            {refreshing && (
              <span
                role="status"
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
              >
                <Loader2 className="size-3.5 animate-spin motion-reduce:animate-none" aria-hidden="true" />
                Updating…
              </span>
            )}
            <div
              role="group"
              aria-label="Lead status"
              className="flex max-w-full gap-1 overflow-x-auto rounded-lg bg-muted ring-1 ring-inset ring-border [scrollbar-width:none] max-sm:flex-wrap"
            >
              {statuses.map((item) => (
                <Button
                  key={item}
                  disabled={waiting}
                  type="button"
                  variant="ghost"
                  onClick={() => onFilterChange(item)}
                  aria-pressed={status === item}
                  className="shrink-0 capitalize focus-visible:-outline-offset-2"
                >
                  {item} <span className="text-xs tabular-nums">{waiting ? <LoadingValue /> : counts?.[item] ?? 0}</span>
                </Button>
              ))}
            </div>
            <Button
              loadingLabel="Exporting…"
              loading={exporting}
              type="button"
              variant="secondary"
              onClick={exportCsv}
              disabled={!pagination?.total || exporting}
            >
              <Download className="size-4" /> Export CSV
            </Button>
          </div>
        </div>
        <div className="hidden overflow-x-auto lg:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Interest / Intent</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="w-10">
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leads.map((lead) => (
                <TableRow
                  key={lead.id}
                  tabIndex={0}
                  aria-label={`View lead ${lead.name}`}
                  className="cursor-pointer hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={(event) => {
                    if (event.target.closest('a, button, select, [role="combobox"], [role="menu"], [role="menuitem"], [role="option"], [data-no-row-click]')) return;
                    openLead(lead.id, event);
                  }}
                  onKeyDown={(event) => {
                    if (event.target !== event.currentTarget) return;
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openLead(lead.id, event);
                    }
                  }}
                >
                  <TableCell className="min-w-28 max-w-48 whitespace-normal"><LeadName lead={lead} /></TableCell>
                  <TableCell className="min-w-44 max-w-96 whitespace-normal">
                    <Contact lead={lead} />
                  </TableCell>
                  <TableCell className="min-w-28 max-w-56 whitespace-normal">{lead.interest || "General inquiry"}</TableCell>
                  <TableCell>
                    <StatusSelect
                      lead={lead}
                      onChange={setLeadStatus}
                      saving={savingId === lead.id}
                    />
                  </TableCell>
                  <TableCell>
                    <Tooltip content={fullDate(lead.createdAt)}>
                      <span tabIndex={0}>{relativeTime(lead.createdAt, now)}</span>
                    </Tooltip>
                  </TableCell>
                  <TableCell data-no-row-click>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          size="icon-sm"
                          variant="ghost"
                          aria-label={`Actions for ${lead.name}`}
                          onClick={(event) => {
                            returnFocusRef.current = event.currentTarget.closest("tr");
                          }}
                          onFocus={(event) => {
                            returnFocusRef.current = event.currentTarget.closest("tr");
                          }}
                        >
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => onSelect(lead.id)}>
                          View details
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="space-y-3 bg-background p-3 empty:hidden lg:hidden">
          {leads.map((lead) => (
            <Card key={lead.id} className="space-y-2 p-4">
              <div className="relative">
                <Button
                  variant="ghost"
                  type="button"
                  onClick={(event) => openLead(lead.id, event)}
                  className="w-full justify-start px-0! after:absolute after:inset-0"
                >
                  <span className="truncate"><LeadName lead={lead} /></span>
                </Button>
                <p className="text-sm text-foreground">{lead.interest || "General inquiry"}</p>
                <Tooltip content={fullDate(lead.createdAt)}>
                  <p tabIndex={0} className="text-xs text-muted-foreground">
                    {relativeTime(lead.createdAt, now)}
                  </p>
                </Tooltip>
              </div>
              <Contact lead={lead} />
              <StatusSelect lead={lead} onChange={setLeadStatus} saving={savingId === lead.id} />
            </Card>
          ))}
        </div>
        {waiting ? <PanelLoading inline className="min-h-72" onRetry={error ? onRetry : undefined} /> : <>
        {!leads.length && (
          <EmptyState className={styles.insetEmpty} title="No leads match" body="Try another search or status."
            action={<Button
              variant="link"
              onClick={() => {
                onQueryChange("");
                onFilterChange("all");
              }}
            >
              Clear filters
            </Button>} />
        )}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 text-[13px] text-muted-foreground">
          <span>
            Showing {pagination?.from ?? 0}–{pagination?.to ?? 0} of {pagination?.total ?? 0}
          </span>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="icon-sm"
              aria-label="Previous page"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
            >
              <ChevronLeft className="size-4" />
            </Button>
            <span>
              {page} / {pages}
            </span>
            <Button
              variant="secondary"
              size="icon-sm"
              aria-label="Next page"
              disabled={page >= pages}
              onClick={() => onPageChange(page + 1)}
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
        </>}
      </Card>
      <Sheet
        open={Boolean(selectedId)}
        onOpenChange={(open) => {
          if (!open) onClose();
        }}
      >
        <SheetContent className={`${styles.surface} ${styles.leadDrawer} w-full gap-5 overflow-y-auto bg-card p-5 motion-reduce:animate-none sm:max-w-[380px]`}
          onCloseAutoFocus={(event) => {
            if (returnFocusRef.current?.isConnected) {
              event.preventDefault();
              returnFocusRef.current.focus();
            }
          }}>
          <SheetHeader className="p-0 pr-8">
            <SheetTitle>{selected?.name || "Lead details"}</SheetTitle>
            <Tooltip content={fullDate(selectedCreatedAt)}>
              <SheetDescription tabIndex={selectedCreatedAt ? 0 : undefined}>
                {selectedCreatedAt ? `Created ${shortDate(selectedCreatedAt)}` : "Contact and appointment request"}
              </SheetDescription>
            </Tooltip>
          </SheetHeader>
          {(detailLoading || detailError) && (
            <PanelLoading inline className="min-h-72" onRetry={detailError ? onDetailRetry : undefined} />
          )}
          {selected && !detailError && (
            <div className="flex flex-1 flex-col gap-5 text-sm">
              <div className="grid grid-cols-[repeat(auto-fit,minmax(4.75rem,1fr))] gap-2">
                {selected.phone && <Button asChild variant="secondary">
                  <a href={`tel:${selected.phone}`}>
                    <Phone className="size-4" />
                    Call
                  </a>
                </Button>}
                {selected.email && <Button asChild variant="secondary">
                  <a href={`mailto:${selected.email}`}>
                    <Mail className="size-4" />
                    Email
                  </a>
                </Button>}
                {selected.phone && <Button
                  variant="secondary"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(selected.phone);
                      toast.success("Phone copied.");
                    } catch {
                      toast.error("Could not copy phone.");
                    }
                  }}
                  aria-label="Copy phone"
                >
                  <Copy className="size-4" />
                  Copy
                </Button>}
              </div>
              <dl className="divide-y border-y">
              {[
                ["Email", selected.email || "—"],
                ["Phone", selected.phone || "—"],
                ["Interest", selected.interest || "General inquiry"],
                ["Source", sourceLabel(selected.source)],
                [appointment.label, appointment.value],
              ].map(([label, value]) => (
                <div key={label} className="py-2.5">
                  <dt className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{label}</dt>
                  <dd className="mt-0.5 wrap-anywhere text-foreground">{value}</dd>
                </div>
              ))}
              </dl>
              {Object.hasOwn(selected, "notes") && (
                <LeadNotes key={selected.id} lead={selected} onSave={onSaveNotes} />
              )}
              <div>
                <p className="mb-1 text-[11px] uppercase tracking-wide text-muted-foreground">Status</p>
                <StatusSelect
                  lead={selected}
                  onChange={setLeadStatus}
                  saving={savingId === selected.id}
                />
              </div>
              {selected.conversationId && (
                <Button asChild className="mt-auto w-full">
                  <Link
                    href={`/dashboard/conversations?conversation=${encodeURIComponent(selected.conversationId)}`}
                  >
                    View conversation
                  </Link>
                </Button>
              )}
            </div>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
