import { AUTH_TOKEN_KEY, removeAuthToken } from "@/lib/auth-storage";
import { loginUrl } from "@/lib/auth-redirect";
import { getErrorMessage, getFieldErrors, isPlanLimitError } from "@/lib/api-errors";
import { toast } from "sonner";

const base = (process.env.NEXT_PUBLIC_API_BASE_URL || "").replace(/\/$/, "");
const apiPrefix = "/api/v1";

export function getToken() {
  if (typeof window === "undefined") return null;
  const value = window.localStorage.getItem(AUTH_TOKEN_KEY);
  if (!value) return null;
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

function createUrl(url, data, method, prefix) {
  if (!base) throw new Error("NEXT_PUBLIC_API_BASE_URL is required for Laravel API requests.");
  const endpoint = `${base}${prefix}/${String(url || "").replace(/^\/+/, "")}`;
  if (!["GET", "HEAD"].includes(method) || !data) return endpoint;
  const query = new URLSearchParams();
  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined && value !== null) query.set(key, String(value));
  });
  return query.size ? `${endpoint}?${query}` : endpoint;
}

async function parseResponse(response, responseType) {
  if (response.status === 204 || response.headers.get("content-length") === "0") return null;
  if (responseType === "blob") return response.blob();
  if (responseType === "text") return response.text();
  return response.json();
}

function createApiError(response, payload) {
  const error = new Error(payload?.message || payload?.error || payload?.code || "Request failed");
  const headerRetry = Number(response.headers?.get?.("Retry-After"));
  error.status = response.status;
  error.code = payload?.code || payload?.error_code || "";
  error.retryAfter =
    payload?.retry_after ??
    payload?.retry_after_seconds ??
    (Number.isFinite(headerRetry) && headerRetry > 0 ? headerRetry : null);
  error.errors = payload?.errors || null;
  // fieldErrors: { field: firstMessage } so callers show one message per input.
  error.fieldErrors = getFieldErrors({ errors: payload?.errors });
  error.payload = payload;
  return error;
}

/**
 * Fetch API client for browser and server components. GET requests retain
 * Next.js fetch caching defaults; pass `cache` or `next` to override them.
 */
export default async function callApi({
  url,
  data,
  method = "GET",
  prefix = apiPrefix,
  responseType = "json",
  headers = {},
  toastr = true,
  cache,
  next,
  signal,
} = {}) {
  const requestMethod = method.toUpperCase();
  const isBrowser = typeof window !== "undefined";
  const token = getToken();
  const loadingToast = toastr && isBrowser ? toast.loading("Loading...") : null;

  try {
    const response = await fetch(createUrl(url, data, requestMethod, prefix), {
      method: requestMethod,
      headers: {
        Accept: "application/json",
        ...(data instanceof FormData ? {} : { "Content-Type": "application/json" }),
        ...headers,
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      credentials: "include",
      body:
        ["GET", "HEAD"].includes(requestMethod) || data === undefined
          ? undefined
          : data instanceof FormData
            ? data
            : JSON.stringify(data),
      ...(cache !== undefined ? { cache } : {}),
      ...(next !== undefined ? { next } : {}),
      ...(signal ? { signal } : {}),
    });
    let payload;
    try {
      payload = await parseResponse(response, responseType);
    } catch (parseError) {
      // An error response with a missing/invalid body still needs its status.
      if (!response.ok) throw createApiError(response, null);
      throw parseError;
    }
    if (!response.ok || payload?.success === false || Number(payload?.responseCode) >= 400) {
      throw createApiError(response, payload);
    }

    if (toastr && isBrowser && payload?.responseCode === 200 && payload.message) {
      toast.success(payload.message, { id: loadingToast });
    } else if (loadingToast) {
      toast.dismiss(loadingToast);
    }
    return payload;
  } catch (error) {
    const redirectingToLogin =
      error.status === 401 &&
      isBrowser &&
      getToken() === token &&
      /^\/(?:dashboard|onboarding)(?:\/|$)/.test(window.location.pathname);
    if (redirectingToLogin) {
      removeAuthToken();
      window.location.replace(loginUrl(window.location.pathname + window.location.search));
    }
    if (loadingToast) toast.dismiss(loadingToast);
    if (isBrowser && isPlanLimitError(error)) {
      toast.error(getErrorMessage(error), {
        id: "plan-limit",
        action: { label: "Upgrade", onClick: () => window.location.assign("/dashboard/billing") },
      });
    } else if (toastr && isBrowser && !redirectingToLogin) {
      toast.error(getErrorMessage(error));
    }
    throw error;
  }
}
