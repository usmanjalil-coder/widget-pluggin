"use client";

import KnowledgeBasePanel from "@/components/dashboard/KnowledgeBasePanel";

export default function Loading() {
  return <KnowledgeBasePanel loading documents={[]} stats={{}} query="" status="all" />;
}
