import { cn } from "@/lib/utils";

export default function StatusStrip({ children, action, danger = false }) {
  return (
    <div
      role={danger ? "alert" : "status"}
      className={cn(
        "flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-card px-4 py-2 text-[13px]",
        danger && "border-destructive/25 bg-destructive-bg text-destructive",
      )}
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 [overflow-wrap:anywhere]">
        {children}
      </div>
      {action}
    </div>
  );
}
