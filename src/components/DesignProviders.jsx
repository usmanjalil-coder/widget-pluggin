"use client";
import { useEffect } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { clearQueryCache, getQueryClient } from "@/lib/query-client";
import { Toaster } from "@/components/ui/sonner";

export default function DesignProviders({ children }) {
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === "token" || event.key === null) clearQueryCache();
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  return (
    <QueryClientProvider client={getQueryClient()}>
      {children}
      <Toaster position="bottom-right" closeButton />
    </QueryClientProvider>
  );
}
