import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

export default function BotSaveBar({
  dirty,
  saving,
  loading = false,
  onDiscard,
  onSave,
  invalid,
  mobileAction,
  showStatus = Boolean(mobileAction),
}) {
  const unsavedLabel = showStatus ? "You have unsaved changes" : "Unsaved changes";

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-2 border-t border-border bg-card p-3 shadow-sm",
        "motion-safe:transition-[left] motion-safe:duration-150 md:left-[var(--dashboard-sidebar-width,0px)]",
        mobileAction && "max-lg:flex-col max-lg:pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:px-5",
        showStatus && !mobileAction && "max-sm:pb-[max(0.75rem,env(safe-area-inset-bottom))]",
        showStatus && !mobileAction && process.env.NODE_ENV === "development" && "max-md:pl-16",
        showStatus && dirty && "border-t-primary",
      )}
    >
      <span
        role="status"
        className={cn("text-sm text-muted-foreground", showStatus && "flex items-center gap-2 text-[13px]")}
      >
        {showStatus && (
          <span aria-hidden="true" className={cn("size-2 rounded-full", dirty ? "bg-primary" : "bg-success")} />
        )}
        {loading ? "Loading…" : dirty ? unsavedLabel : "All changes saved"}
      </span>
      <div
        className={cn(
          "flex gap-2",
          showStatus && !mobileAction && "shrink-0",
          mobileAction && "max-lg:w-full max-lg:[&>button]:flex-1",
        )}
      >
        {mobileAction}
        <Button
          type="button"
          variant="secondary"
          disabled={loading || !dirty || saving}
          onClick={onDiscard}
        >
          Discard
        </Button>
        <Button
          className="min-w-0"
          loadingLabel="Saving…"
          loading={saving}
          type={onSave ? "button" : "submit"}
          onClick={onSave}
          disabled={loading || !dirty || saving || invalid}
        >
          Save
        </Button>
      </div>
    </div>
  );
}
