import { Check, Sparkles } from "lucide-react";

export default function AuthShowcase({ signup }) {
  const features = signup
    ? ["Train on your own content", "Customize the look and voice", "Track leads and requests"]
    : ["Answer from your own docs", "Capture leads and requests", "Match your brand"];

  return (
    <aside
      className={
        "hidden flex-col justify-between gap-6 rounded-xl border p-7 lg:flex " +
        (signup ? "bg-muted" : "bg-accent/70 dark:bg-muted")
      }
    >
      <div className="space-y-2">
        <h2 className="text-[28px] leading-[34px] font-semibold tracking-[-0.02em] text-balance">
          {signup
            ? "Start with your content. Make it yours."
            : "Your website assistant, ready to help"}
        </h2>
        <p className="text-sm text-muted-foreground">
          {signup
            ? "Set up an assistant that answers questions and fits your site."
            : "Answer questions and capture leads with the content you already have."}
        </p>
      </div>
      <div className="rounded-xl border bg-card p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
          <Sparkles aria-hidden="true" className="size-[18px] text-primary" />
          Assistant preview
          <span className="ml-auto size-2 rounded-full bg-success" />
        </div>
        <div className="flex flex-col items-start gap-2.5">
          <p className="rounded-xl bg-muted px-3 py-2">Hi! How can I help?</p>
          <p className="self-end rounded-xl bg-primary px-3 py-2 text-primary-foreground">
            What are your hours?
          </p>
          <p className="rounded-xl bg-muted px-3 py-2">I can help with that.</p>
        </div>
      </div>
      <ul className="space-y-2">
        {features.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <Check aria-hidden="true" className="size-4 text-primary" />
            {item}
          </li>
        ))}
      </ul>
    </aside>
  );
}
