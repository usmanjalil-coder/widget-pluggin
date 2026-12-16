"use client";

import ConversationsPanel from "@/components/dashboard/ConversationsPanel";
import styles from "@/components/dashboard/PanelStyles.module.css";
import PageHeader from "@/components/shared/PageHeader";

export default function Loading() {
  return (
    <div className={`${styles.surface} ${styles.collection} md:flex md:h-full md:min-h-0 md:flex-col md:pt-3 md:pb-4`}>
      <div className="mb-4 shrink-0">
        <PageHeader title="Conversations" description="Review chats and follow up with visitors." />
      </div>
      <ConversationsPanel loading waitingForBot range="all" conversations={[]} query="" status="all" page={1} />
    </div>
  );
}
