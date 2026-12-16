"use client";

import { useParams } from "next/navigation";
import BotDetailPage from "@/components/dashboard/pages/BotDetailPage";

export default function Loading() {
  const { id } = useParams();
  return <BotDetailPage botId={id} routeLoading />;
}
