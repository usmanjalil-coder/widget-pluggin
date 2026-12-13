"use client";

import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AUTH_TOKEN_KEY, removeAuthToken } from "@/lib/auth-storage";
import { getCurrentUser } from "@/lib/api/auth.api";
import { getBots } from "@/lib/api/bots.api";
import { BOTS_QUERY_KEY, clearQueryCache } from "@/lib/query-client";
import { loginUrl } from "@/lib/auth-redirect";
import FullPageLoader from "@/components/shared/FullPageLoader";

export const AUTH_USER_QUERY_KEY = ["auth", "me"];

function redirectToLogin() {
  window.location.replace(loginUrl(window.location.pathname + window.location.search));
}

export default function AuthenticatedRoute({ children }) {
  const queryClient = useQueryClient();
  const [hasToken, setHasToken] = useState(null);

  useEffect(() => {
    const token = window.localStorage.getItem(AUTH_TOKEN_KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHasToken(Boolean(token));
    if (!token) return;

    // Run the bots request alongside /auth/me so the dashboard does not wait for auth.
    void queryClient.prefetchQuery({
      queryKey: BOTS_QUERY_KEY,
      queryFn: getBots,
      staleTime: 60_000,
      retry: false,
    });
  }, [queryClient]);

  const authQuery = useQuery({
    queryKey: AUTH_USER_QUERY_KEY,
    queryFn: getCurrentUser,
    enabled: hasToken === true,
    staleTime: 60_000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: false,
  });

  useEffect(() => {
    if (hasToken === null) return;
    if (hasToken && !authQuery.isError) return;

    // No token or rejected session: drop every cached response before leaving.
    clearQueryCache();
    removeAuthToken();
    redirectToLogin();
  }, [hasToken, authQuery.isError]);

  const ready = hasToken === true && !authQuery.isError && Boolean(authQuery.data);
  return ready ? children : <FullPageLoader />;
}
