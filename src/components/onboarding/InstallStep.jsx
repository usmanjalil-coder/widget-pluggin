import { useState } from "react";
import { toast } from "sonner";
import { Check, Clipboard } from "lucide-react";
import { Button, Card } from "@/components/ui";
import { getWidgetSnippet } from "@/lib/widget-script-url";

const INSTRUCTIONS = {
  HTML: [
    "Copy the snippet above.",
    "Paste it before the closing </body> tag.",
    "Publish your site.",
  ],
  WordPress: [
    "Open your theme footer or a header/footer plugin.",
    "Paste the snippet in the footer.",
    "Save and clear any cache.",
  ],
  Shopify: [
    "Open Online Store, Themes, then Edit code.",
    "Open theme.liquid.",
    "Paste the snippet before </body> and save.",
  ],
  Webflow: [
    "Open Project settings and Custom code.",
    "Paste the snippet in Footer code.",
    "Publish your Webflow site.",
  ],
};

export default function InstallStep({ state, update }) {
  const [platform, setPlatform] = useState("HTML");
  const snippet = getWidgetSnippet(state.botId);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      update({ snippetCopied: true });
      toast.success("Snippet copied.");
    } catch {
      toast.error("Copy failed. Select the snippet instead.");
    }
  };
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-1 min-[30rem]:grid-cols-4 rounded-lg border border-border bg-muted p-1">
        {Object.keys(INSTRUCTIONS).map((item) => (
          <Button
            key={item}
            aria-pressed={platform === item}
            type="button"
            variant={platform === item ? "secondary" : "ghost"}
            onClick={() => setPlatform(item)}
          >
            {item}
          </Button>
        ))}
      </div>
      <Card className="space-y-4 p-4 sm:p-5">
        <div className="flex flex-col gap-3 rounded-lg border bg-muted p-4 text-foreground sm:flex-row sm:items-start">
          <code className="min-w-0 flex-1 break-all type-body-sm">{snippet}</code>
          <Button type="button" variant="secondary" onClick={copy}>
            {state.snippetCopied ? (
              <>
                <Check className="size-4" />
                Copied
              </>
            ) : (
              <>
                <Clipboard className="size-4" />
                Copy<span className="sm:hidden"> snippet</span>
              </>
            )}
          </Button>
        </div>
        <ol className="list-decimal space-y-2 pl-5 type-body-sm">
          {INSTRUCTIONS[platform].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </Card>
      <p className="type-body-sm text-muted-foreground">
        Copy the snippet when you&apos;re ready, or finish setup and grab it anytime from the
        Install tab.
      </p>
    </div>
  );
}
