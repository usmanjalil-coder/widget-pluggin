import { onPrimary } from "../../../widget/src/theme.js";
import { brandColors } from "@/config/brand";
import { Check } from "lucide-react";
import { Button, Card, Input, Label } from "@/components/ui";
import CharLimitInput from "@/components/shared/CharLimitInput";
import { HEX_COLOR, TEXT_LIMITS } from "@/lib/limits";
import { COLORS } from "./constants";

export default function AppearanceStep({ state, errors, assistant, greeting, update }) {
  const colorError =
    errors.primaryColor || (!HEX_COLOR.test(state.primaryColor) && "Enter a valid hex color.");
  const pickerColor = state.primaryColor.replace(/^#(.)(.)(.)$/, "#$1$1$2$2$3$3");
  return (
    <Card className="flex min-w-0 flex-col gap-4 p-4 sm:p-5">
      <CharLimitInput
        id="assistant-name"
        label="Assistant name"
        maxLength={TEXT_LIMITS.botName}
        error={errors.botName}
        value={assistant}
        onChange={(event) => update({ botName: event.target.value })}
      />
      <CharLimitInput
        id="assistant-greeting"
        label="Greeting"
        multiline
        rows={4}
        maxLength={TEXT_LIMITS.greetingMessage}
        error={errors.greeting}
        value={greeting}
        onChange={(event) => update({ greeting: event.target.value })}
      />
      <fieldset>
        <legend className="mb-2 type-body-sm font-medium text-foreground">Position</legend>
        <div className="inline-flex max-sm:grid max-sm:grid-cols-2 rounded-lg border border-border bg-muted p-1">
          {["left", "right"].map((item) => (
            <Button
              key={item}
              type="button"
              variant={state.position === item ? "secondary" : "ghost"}
              onClick={() => update({ position: item })}
              aria-pressed={state.position === item}
              className="min-w-20 capitalize"
            >
              {item}
            </Button>
          ))}
        </div>
        {errors.position && (
          <p role="alert" className="type-meta text-destructive">
            {errors.position}
          </p>
        )}
      </fieldset>
      <div>
        <Label htmlFor="primary-color">Primary color</Label>
        <div className="mt-3 flex flex-wrap gap-2">
          {COLORS.map((color) => (
            <Button
              variant="ghost"
              size="icon"
              key={color}
              type="button"
              aria-label={"Use " + color}
              aria-pressed={state.primaryColor.toLowerCase() === color.toLowerCase()}
              onClick={() => update({ primaryColor: color })}
              className="aria-pressed:ring-2 aria-pressed:ring-ring aria-pressed:ring-offset-2 ring-offset-card"
              style={{ backgroundColor: color, color: onPrimary(color) }}
            >
              {state.primaryColor.toLowerCase() === color.toLowerCase() && (
                <Check className="size-4" />
              )}
            </Button>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <Input
            id="primary-color"
            value={state.primaryColor}
            onChange={(event) => update({ primaryColor: event.target.value })}
            aria-invalid={Boolean(colorError)}
            aria-describedby={colorError ? "color-error" : undefined}
          />
          <input
            type="color"
            value={HEX_COLOR.test(state.primaryColor) ? pickerColor : brandColors.lightPrimary}
            onChange={(event) => update({ primaryColor: event.target.value })}
            className="size-10 shrink-0 rounded-lg border border-border bg-card p-1"
            aria-label="Choose primary color"
          />
        </div>
        {colorError && (
          <p id="color-error" role="alert" className="mt-2 type-meta text-destructive">
            {colorError}
          </p>
        )}
      </div>
    </Card>
  );
}
