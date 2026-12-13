"use client";

import { useEffect, useState } from "react";

export default function useDelayedLoading(isLoading, delay = 250) {
  const [loadingState, setLoadingState] = useState({ isLoading, elapsed: false });

  if (loadingState.isLoading !== isLoading) {
    setLoadingState({ isLoading, elapsed: false });
  }

  useEffect(() => {
    if (!isLoading) return undefined;

    const timer = setTimeout(() => setLoadingState({ isLoading: true, elapsed: true }), delay);
    return () => clearTimeout(timer);
  }, [isLoading, delay]);

  return isLoading && loadingState.isLoading && loadingState.elapsed;
}
