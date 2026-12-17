"use client";

import Link from "next/link";
import { Button } from "@/components/ui";
import { Plus } from "lucide-react";
import PlanGate from "./PlanGate";
import usePlanLimits from "./usePlanLimits";

export const CREATE_BOT_PATH = "/dashboard/bots?create=1";

export function CreateBotGate({ children }) {
  const { canCreateBot, botCreationMessage } = usePlanLimits();
  return (
    <PlanGate blocked={!canCreateBot} message={botCreationMessage}>
      {children(canCreateBot)}
    </PlanGate>
  );
}

export default function CreateBotButton({ href, children, disabled, size = "sm", onClick, ...props }) {
  const content = children ?? <><Plus aria-hidden="true" className="size-4" />Create bot</>;

  return (
    <CreateBotGate>
      {(canCreateBot) => {
        const blocked = !canCreateBot || disabled;

        return href && !blocked ? (
          <Button {...props} size={size} asChild>
            <Link href={href} onClick={onClick}>{content}</Link>
          </Button>
        ) : (
          <Button {...props} type="button" size={size} disabled={blocked} onClick={blocked ? undefined : onClick}>
            {content}
          </Button>
        );
      }}
    </CreateBotGate>
  );
}
