import { Button, Card, Input, Label } from "@/components/ui";
import styles from "./Onboarding.module.css";
import { INDUSTRIES } from "./constants";
import { validUrl } from "./validation";
import BotPurposeField from "@/components/shared/BotPurposeField";

export default function BusinessStep({ state, errors, update, setIndustry }) {
  const urlError =
    errors.websiteUrl || (!validUrl(state.websiteUrl) && "Enter a complete http or https URL.");
  return (
    <Card className="flex min-w-0 flex-col gap-4 p-4 sm:p-5">
      <div className="space-y-2">
        <Label htmlFor="business-name">Business name</Label>
        <Input
          id="business-name"
          required
          aria-invalid={Boolean(errors.businessName)}
          aria-describedby={errors.businessName ? "business-error" : undefined}
          value={state.businessName}
          onChange={(event) => update({ businessName: event.target.value })}
          placeholder="Example: BrightSmile Dental"
        />
        {errors.businessName && (
          <p id="business-error" role="alert" className="type-meta text-destructive">
            {errors.businessName}
          </p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="website-url">
          Website URL <span className="text-muted-foreground">(optional)</span>
        </Label>
        <Input
          id="website-url"
          type="url"
          value={state.websiteUrl}
          onChange={(event) => update({ websiteUrl: event.target.value })}
          placeholder="https://example.com"
          aria-invalid={Boolean(urlError)}
          aria-describedby={urlError ? "url-error" : undefined}
        />
        {urlError && (
          <p id="url-error" role="alert" className="type-meta text-destructive">
            {urlError}
          </p>
        )}
      </div>
      <BotPurposeField value={state.purpose} onChange={(purpose) => update({ purpose })} />
      {errors.purpose && (
        <p role="alert" className="type-meta text-destructive">
          {errors.purpose}
        </p>
      )}
      <fieldset>
        <legend className="mb-3 type-body-sm font-medium text-foreground">Industry</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {INDUSTRIES.map(([id, label, Icon]) => (
            <Button
              variant="secondary"
              aria-pressed={state.industry === id}
              key={id}
              type="button"
              onClick={() => setIndustry(id)}
              className={`${styles.industry} justify-start text-left`}
            >
              <Icon className="size-4" />
              {label}
            </Button>
          ))}
        </div>
        {errors.industry && (
          <p role="alert" className="type-meta text-destructive">
            {errors.industry}
          </p>
        )}
      </fieldset>
    </Card>
  );
}
