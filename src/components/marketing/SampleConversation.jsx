import Logo from "@/components/brand/Logo";

export default function SampleConversation({ messages, showLabels = false }) {
  return (
    <div className="type-body-sm mt-6 space-y-3 rounded-xl border border-border bg-card p-5">
      {messages.map((message, index) => {
        const visitor = message.from === "visitor";
        return (
          <div key={index} className={visitor ? "flex justify-end" : "flex items-start gap-2"}>
            {!visitor && <span aria-hidden="true" className="shrink-0"><Logo size={24} showWordmark={false} /></span>}
            <p className={visitor
              ? "max-w-[88%] rounded-xl rounded-br-sm bg-[var(--button-orange)] px-3 py-2 text-[var(--button-on-orange)]"
              : "max-w-[88%] rounded-xl rounded-bl-sm bg-muted px-3 py-2 text-foreground"}>
              {showLabels && <strong>{visitor ? "Visitor: " : "Assistant: "}</strong>}
              {message.text}
            </p>
          </div>
        );
      })}
    </div>
  );
}
