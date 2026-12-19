"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Plus, Search, Trash2 } from "lucide-react";
import { Button, Input, Label, Switch } from "@/components/ui";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tooltip } from "@/components/ui/tooltip";

const FIELD_TYPES = ["text", "phone", "email", "date"];
const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
const FALLBACK_TIMEZONES = ["UTC", "America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles", "Europe/London", "Europe/Paris", "Asia/Karachi", "Asia/Dubai", "Asia/Tokyo", "Australia/Sydney"];
const TIMEZONES = typeof Intl.supportedValuesOf === "function"
  ? ["UTC", ...Intl.supportedValuesOf("timeZone")]
  : FALLBACK_TIMEZONES;
const BOOKING_FIELDS = [
  { id: "name", label: "Full name", type: "text", required: true },
  { id: "email", label: "Email", type: "email", required: false },
  { id: "phone", label: "Phone", type: "phone", required: false },
  { id: "preferred_time", label: "Preferred date", type: "date", required: false },
  { id: "interest", label: "Service or interest", type: "text", required: false },
];

function scheduleSummary(hours) {
  const days = DAYS.filter((day) => hours[day] && !hours[day].closed);
  if (!days.length) return Object.keys(hours).length ? "Closed every day" : "No working hours configured";
  const { open, close } = hours[days[0]];
  if (!open || !close || days.some((day) => hours[day].open !== open || hours[day].close !== close)) {
    return "Custom schedule";
  }
  const shortDay = (day) => day[0].toUpperCase() + day.slice(1, 3);
  const labels = days.map(shortDay);
  const range = days.length > 2 && DAYS.indexOf(days.at(-1)) - DAYS.indexOf(days[0]) === days.length - 1
    ? labels[0] + "–" + labels.at(-1) : labels.join(", ");
  return range + " · " + open + " – " + close;
}

export default function BookingSettingsEditor({ settings, updateDraftField, capture, errors }) {
  const scheduleRef = useRef(null);
  const bookingRef = useRef(null);
  useEffect(() => {
    for (const [key, ref] of [["workingHours", scheduleRef], ["bookingFields", bookingRef]]) {
      if (ref.current && Object.keys(errors).some((path) => path.startsWith("settings." + key))) {
        ref.current.open = true;
      }
    }
  }, [errors]);
  const [timezoneSearch, setTimezoneSearch] = useState("");
  const [timezoneOpen, setTimezoneOpen] = useState(false);
  const [activeTimezoneIndex, setActiveTimezoneIndex] = useState(0);
  const timezonePickerRef = useRef(null);
  const fields = settings.bookingFields ?? [];
  const hours = settings.workingHours ?? {};
  const availableTimezones = settings.timezone && !TIMEZONES.includes(settings.timezone)
    ? [settings.timezone, ...TIMEZONES]
    : TIMEZONES;
  const matchingTimezones = availableTimezones.filter((timezone) =>
    timezone.toLowerCase().includes(timezoneSearch.trim().toLowerCase()),
  );
  useEffect(() => {
    if (timezoneOpen) {
      timezonePickerRef.current
        ?.querySelector(`#timezone-option-${activeTimezoneIndex}`)
        ?.scrollIntoView({ block: "nearest" });
    }
  }, [activeTimezoneIndex, timezoneOpen]);
  useEffect(() => {
    if (!timezoneOpen) return undefined;
    const closeOnOutsideClick = (event) => {
      if (!timezonePickerRef.current?.contains(event.target)) {
        setTimezoneOpen(false);
        setTimezoneSearch("");
      }
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [timezoneOpen]);
  const selectTimezone = (timezone) => {
    updateDraftField("settings", "timezone", timezone);
    setTimezoneOpen(false);
    setTimezoneSearch("");
    setActiveTimezoneIndex(0);
  };
  const updateFields = (value) => updateDraftField("settings", "bookingFields", value);
  const updateField = (index, patch) => {
    updateFields(fields.map((field, i) => (i === index ? { ...field, ...patch } : field)));
  };
  const updateHours = (day, patch) => {
    updateDraftField("settings", "workingHours", {
      ...hours,
      [day]: { ...hours[day], ...patch },
    });
  };
  const nextField = BOOKING_FIELDS.find(
    ({ id }) => !fields.some((field) => field.id === id),
  );

  return (
    <div className="space-y-3 border-t pt-3">
      {Object.hasOwn(settings, "timezone") && (
        <div className="grid items-end gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div className="min-w-0 space-y-1.5">
            <Label htmlFor="working-hours-timezone">Timezone (working hours)</Label>
            <div
              ref={timezonePickerRef}
              className="relative"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setTimezoneOpen(false);
                  setTimezoneSearch("");
                }
              }}
            >
              <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                id="working-hours-timezone"
                role="combobox"
                aria-invalid={Boolean(errors["settings.timezone"])}
                aria-autocomplete="list"
                aria-expanded={timezoneOpen}
                aria-controls="working-hours-timezone-options"
                aria-activedescendant={timezoneOpen && matchingTimezones.length
                  ? `timezone-option-${activeTimezoneIndex}` : undefined}
                autoComplete="off"
                placeholder="Select timezone"
                className="pl-9"
                value={timezoneOpen ? timezoneSearch : (settings.timezone ?? "")}
                onFocus={() => {
                  setTimezoneOpen(true);
                  setTimezoneSearch("");
                  setActiveTimezoneIndex(0);
                }}
                onChange={(event) => {
                  setTimezoneSearch(event.target.value);
                  setActiveTimezoneIndex(0);
                  setTimezoneOpen(true);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setTimezoneOpen(false);
                    setTimezoneSearch("");
                  } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                    event.preventDefault();
                    setTimezoneOpen(true);
                    setActiveTimezoneIndex((index) => Math.max(0, Math.min(
                      matchingTimezones.length - 1,
                      index + (event.key === "ArrowDown" ? 1 : -1),
                    )));
                  } else if (event.key === "Enter" && timezoneOpen) {
                    event.preventDefault();
                    if (matchingTimezones.length) selectTimezone(matchingTimezones[activeTimezoneIndex]);
                  }
                }}
              />
              {timezoneOpen && (
                <div
                  id="working-hours-timezone-options"
                  role="listbox"
                  aria-label="Timezones"
                  className="absolute z-20 mt-1 max-h-40 w-full overflow-y-auto rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-md"
                >
                  {settings.timezone && !timezoneSearch && (
                    <Button
                      variant="ghost"
                      type="button"
                      className="w-full justify-start text-left"
                      onClick={() => selectTimezone(null)}
                    >
                      Clear timezone
                    </Button>
                  )}
                  {matchingTimezones.map((timezone, index) => (
                    <Button
                      variant="ghost"
                      key={timezone}
                      id={`timezone-option-${index}`}
                      type="button"
                      role="option"
                      aria-selected={settings.timezone === timezone}
                      className={`w-full justify-between text-left ${index === activeTimezoneIndex ? "bg-accent" : ""}`}
                      onMouseEnter={() => setActiveTimezoneIndex(index)}
                      onClick={() => selectTimezone(timezone)}
                    >
                      <span className="truncate">{timezone}</span>
                      {settings.timezone === timezone && (
                        <Check aria-hidden="true" className="size-4 text-primary" />
                      )}
                    </Button>
                  ))}
                  {!matchingTimezones.length && (
                    <p className="px-3 py-2 text-sm text-muted-foreground">No matching timezones.</p>
                  )}
                </div>
              )}
            </div>
          </div>
          <Button
            type="button"
            variant="secondary"
            onClick={() =>
              updateDraftField(
                "settings",
                "timezone",
                Intl.DateTimeFormat().resolvedOptions().timeZone,
              )
            }
          >
            Use browser timezone
          </Button>
          {errors["settings.timezone"] && <p className="col-span-full text-xs text-destructive">{errors["settings.timezone"]}</p>}
          {!settings.timezone && Object.values(hours).some((day) => !day.closed) && (
            <p className="col-span-full text-xs text-warning-foreground">
              Set a timezone so booking times are clear to visitors.
            </p>
          )}
        </div>
      )}
      <p className="text-sm text-muted-foreground">
        Working hours are shared with visitors when they ask about your timings.
      </p>
      <details ref={scheduleRef}>
        <summary>
          <span>{scheduleSummary(hours)}</span>
          <Button asChild variant="link">
            <span>Edit schedule <ChevronDown aria-hidden="true" className="size-4" /></span>
          </Button>
        </summary>
        <div className="mt-3 space-y-3">
          {hours.monday && (
            <Button
              type="button"
              variant="secondary"
              disabled={hours.monday.closed || !hours.monday.open || !hours.monday.close}
              onClick={() =>
                updateDraftField(
                  "settings",
                  "workingHours",
                  Object.fromEntries(
                    Object.entries(hours).map(([day, schedule]) => [
                      day,
                      schedule.closed
                        ? schedule
                        : {
                            ...schedule,
                            open: hours.monday.open,
                            close: hours.monday.close,
                          },
                    ]),
                  ),
                )
              }
            >
              Copy Monday&apos;s hours to all open days
            </Button>
          )}
          {Object.entries(hours).map(([day, schedule]) => (
            <div key={day} className="space-y-3 rounded-lg border p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium capitalize">{day}</span>
                <Switch
                  label={schedule.closed ? "Closed" : "Open"}
                  aria-label={`${day} open`}
                  checked={!schedule.closed}
                  onChange={(open) =>
                    updateHours(
                      day,
                      open ? { closed: false } : { closed: true, open: null, close: null },
                    )
                  }
                />
              </div>
              {!schedule.closed && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {["open", "close"].map((key) => (
                    <div key={key} className="min-w-0 space-y-2">
                      <Label htmlFor={`hours-${day}-${key}`}>
                        {key === "open" ? "Opening time" : "Closing time"}
                      </Label>
                      <Input
                        id={`hours-${day}-${key}`}
                        aria-label={`${day} ${key === "open" ? "opening" : "closing"} time`}
                        type="time"
                        aria-invalid={Boolean(errors["settings.workingHours." + day + "." + key])}
                        required
                        value={schedule[key] ?? ""}
                        onChange={(event) =>
                          updateHours(day, { [key]: event.target.value || null })
                        }
                      />
                      {errors["settings.workingHours." + day + "." + key] && (
                        <p className="text-xs text-destructive">{errors["settings.workingHours." + day + "." + key]}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          {Object.keys(hours).length === 0 && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">No working hours configured.</p>
              <Button
                type="button"
                variant="secondary"
                onClick={() =>
                  updateDraftField(
                    "settings",
                    "workingHours",
                    Object.fromEntries(
                      DAYS.map((day) => [day, { open: null, close: null, closed: true }]),
                    ),
                  )
                }
              >
                <Plus className="size-4" /> Set working hours
              </Button>
            </div>
          )}
        </div>
      </details>
      {capture && (
        <details ref={bookingRef}>
          <summary>
            Booking form fields
            <span className="flex items-center gap-1 text-primary">
              {fields.length} / 5 <ChevronDown aria-hidden="true" className="size-4" />
            </span>
          </summary>
          <div className="mt-3 space-y-4">
            {fields.length === 0 && (
              <p className="text-sm text-muted-foreground">
                No booking fields yet. Add the details you need from visitors.
              </p>
            )}
            {fields.map((field, index) => (
              <div key={field.id} className="space-y-3 rounded-lg border p-4">
                <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_140px]">
                  <div className="space-y-2">
                    <Label htmlFor={`booking-label-${field.id}`}>Field label</Label>
                    <Tooltip content="Enter a field label.">
                      <Input
                        id={`booking-label-${field.id}`}
                        value={field.label}
                        required
                        maxLength={80}
                        aria-invalid={Boolean(errors["settings.bookingFields." + index + ".label"])}
                        pattern=".*\S.*"
                        onChange={(event) => updateField(index, { label: event.target.value })}
                      />
                    </Tooltip>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`booking-type-${field.id}`}>Type</Label>
                    <Select value={field.type} onValueChange={(type) => updateField(index, { type })}>
                      <SelectTrigger id={`booking-type-${field.id}`} className="w-full capitalize">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {FIELD_TYPES.map((type) => (
                          <SelectItem key={type} value={type} className="capitalize">
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                {Object.entries(errors).filter(([key]) => key.startsWith("settings.bookingFields." + index + "."))
                  .map(([key, message]) => <p key={key} className="text-xs text-destructive">{message}</p>)}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Switch
                    label="Required"
                    aria-label={`${field.label || "Field"} required`}
                    checked={field.required}
                    onChange={(required) => updateField(index, { required })}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    aria-label={`Remove ${field.label || "field"}`}
                    onClick={() => updateFields(fields.filter((_, i) => i !== index))}
                  >
                    <Trash2 className="size-4" /> Remove
                  </Button>
                </div>
              </div>
            ))}
            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="button"
                variant="secondary"
                disabled={fields.length >= BOOKING_FIELDS.length || !nextField}
                onClick={() => nextField && updateFields([...fields, nextField])}
              >
                <Plus className="size-4" /> Add field
              </Button>
              <span className="text-[13px] text-muted-foreground">{fields.length}/5 fields</span>
            </div>
          </div>
        </details>
      )}
    </div>
  );
}
