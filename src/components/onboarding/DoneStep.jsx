import { useState } from "react";
import { AlertCircle, Check, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Button, Card } from "@/components/ui";
import { completeOnboarding } from "@/lib/api/onboarding.api";
import { getErrorMessage, getFieldErrors } from "@/lib/api-errors";
import KnowledgeStep from "./KnowledgeStep";

export default function DoneStep({
  state,
  assistant,
  greeting,
  headingRef,
  onComplete,
  onInvalid,
}) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const checklist = [
    ["Assistant created by registration", Boolean(state.botId)],
    ["Branding", null],
    ["Snippet copied", state.snippetCopied],
  ];

  async function save() {
    if (saving) return;
    setSaving(true);
    setError("");
    try {
      await completeOnboarding({ ...state, botName: assistant, greeting });
    } catch (saveError) {
      setSaving(false);
      if (!onInvalid(getFieldErrors(saveError))) {
        setError(getErrorMessage(saveError, "Please try again."));
      }
      return;
    }
    toast.success("Onboarding completed.");
    onComplete();
  }

  return (
    <div className="mx-auto flex max-w-[540px] flex-col gap-5 py-4 text-center">
      <span className="mx-auto grid size-14 place-items-center rounded-full bg-success-bg text-success-foreground">
        <CheckCircle2 className="size-8" />
      </span>
      <div>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-xl font-semibold tracking-tight outline-none"
        >
          Your setup is ready
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Save these choices to your account to continue to the dashboard.
        </p>
      </div>
      <Card className="divide-y p-0 text-left">
        {checklist.map(([label, complete]) => (
          <div key={label} className="flex items-center gap-3 px-4 py-4 sm:px-5">
            {complete ? (
              <Check className="size-4 text-success-foreground" />
            ) : (
              <AlertCircle className="size-4 text-warning-foreground" />
            )}
            <span className="flex-1 text-sm">{label}</span>
            <span
              className={`text-xs ${complete ? "text-success-foreground" : "text-warning-foreground"}`}
            >
              {complete ? "Complete" : complete === null ? "Ready to save" : "Needs attention"}
            </span>
          </div>
        ))}
      </Card>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          Couldn&apos;t save. {error}
        </p>
      )}
      <Button
        loading={saving}
        onClick={save}
        disabled={saving}
        aria-label={saving ? "Saving setup" : undefined}
        className="sm:min-w-52 sm:self-center"
      >
        {error ? "Retry" : "Go to dashboard"}
      </Button>
      {!saving && <KnowledgeStep botId={state.botId} />}
    </div>
  );
}
