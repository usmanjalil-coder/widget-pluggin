import Link from "next/link";
import { AlertCircle, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui";

export default function KnowledgeStep({ botId }) {
  return (
    <aside className="flex items-start gap-3 rounded-xl border border-warning/30 bg-warning-bg p-4 text-left type-body-sm text-foreground">
      <AlertCircle className="size-5 shrink-0 text-warning-foreground" aria-hidden />
      <div>
        <p>Add your content from Knowledge Base after setup.</p>
        <Button asChild variant="link" className="mt-1">
          <Link href={`/dashboard/bots/${encodeURIComponent(botId)}?tab=knowledge`}>
            Open Knowledge Base <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </aside>
  );
}
