"use client";

import CharLimitInput from "./CharLimitInput";

export default function AssistantRulesField({ value, onChange, id = "assistant-rules", error }) {
  return (
    <CharLimitInput
      id={id}
      label="Assistant instructions"
      multiline
      rows={5}
      maxLength={2000}
      value={value || ""}
      onChange={onChange}
      error={error}
      placeholder="Describe how your assistant should respond and any business rules to follow."
    />
  );
}
