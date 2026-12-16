import { Check } from "lucide-react";
import { STEPS } from "./constants";

export default function Stepper({ step }) {
  const percent = ((step + 1) / STEPS.length) * 100;
  return (
    <nav aria-label="Onboarding progress" className="mx-auto w-full max-w-[760px]">
      <ol className="hidden sm:flex">
        {STEPS.map((label, index) => {
          const complete = index < step || step === STEPS.length - 1;
          const current = index === step;
          return (
            <li
              key={label}
              aria-current={current ? "step" : undefined}
              className="flex min-w-0 flex-1 flex-col items-center gap-2"
            >
              <div className="flex w-full items-center" aria-hidden>
                <span
                  className={`h-px flex-1 ${index === 0 ? "" : index <= step ? "bg-primary" : "bg-border"}`}
                />
                <span
                  className={
                    "grid size-7 place-items-center rounded-full border type-meta font-semibold " +
                    (complete
                      ? "border-primary bg-primary text-primary-foreground"
                      : current
                        ? "border-2 border-primary bg-accent text-accent-foreground"
                        : "bg-card text-muted-foreground")
                  }
                >
                  {complete ? <Check className="size-4" /> : index + 1}
                </span>
                <span
                  className={`h-px flex-1 ${index === STEPS.length - 1 ? "" : index < step ? "bg-primary" : "bg-border"}`}
                />
              </div>
              <span
                className={`text-center type-meta ${current ? "font-semibold" : "text-muted-foreground"}`}
              >
                {label}
              </span>
            </li>
          );
        })}
      </ol>
      <div className="space-y-2 sm:hidden">
        <p className="flex justify-between gap-2 type-meta font-medium">
          Step {step + 1} of {STEPS.length} · {STEPS[step]}
          <span>{percent}%</span>
        </p>
        <div className="h-1.5 overflow-hidden rounded-full bg-border" aria-hidden>
          <div
            className="h-full rounded-full bg-primary motion-safe:transition-[width]"
            style={{ width: percent + "%" }}
          />
        </div>
      </div>
    </nav>
  );
}
