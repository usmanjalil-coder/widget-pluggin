const GENERIC_MESSAGES = new Set([
  "validation error",
  "validation error.",
  "validation failed",
  "validation failed.",
  "the given data was invalid.",
  "unprocessable content",
  "forbidden",
  "conflict",
  "unauthorized",
  "not found",
  "too many requests",
]);

/**
 * Normalize the backend `errors` object ({ field: ["message", ...] })
 * into a map of `{ field: firstMessage }`. Returns an empty object when
 * the error carries no field errors.
 *
 * @param {unknown} error
 * @returns {Record<string, string>}
 */
export function getFieldErrors(error) {
  const errors = error?.fieldErrors ?? error?.errors ?? null;
  if (!errors || typeof errors !== "object" || Array.isArray(errors)) return {};

  const result = {};

  Object.entries(errors).forEach(([field, messages]) => {
    const list = Array.isArray(messages) ? messages : [messages];
    const first = list.find((message) => typeof message === "string" && message.trim());

    if (first) result[field] = first.trim();
  });

  return result;
}

export function isPlanLimitError(error) {
  return error?.code === "plan_limit_reached" || error?.payload?.code === "plan_limit_reached";
}

export function isGenericMessage(message) {
  return !message || GENERIC_MESSAGES.has(String(message).trim().toLowerCase());
}

/**
 * Turn any thrown API/network error into one user-facing message.
 *
 * 422  -> first field error (never the generic "Validation error")
 * 429  -> retry-after aware wait message
 * 403  -> server message, else access denied
 * 404  -> server message, else not found
 * 401  -> server message, else session expired
 * 5xx / network -> generic failure
 *
 * @param {unknown} error
 * @param {string} [fallback]
 * @returns {string}
 */
export function getErrorMessage(error, fallback = "") {
  if (!error) return fallback || "Something went wrong. Please try again.";

  const status = Number(
    error.status ?? error.response?.status ?? error.payload?.responseCode,
  );
  const fieldErrors = getFieldErrors(error);
  const firstFieldMessage = Object.values(fieldErrors)[0];
  const rawMessage = typeof error.message === "string" ? error.message.trim() : "";
  const serverMessage = isGenericMessage(rawMessage) ? "" : rawMessage;
  if (isPlanLimitError(error) && serverMessage) return serverMessage;

  if (status === 429) {
    const retry = Number(error.retryAfter);
    return Number.isFinite(retry) && retry > 0
      ? `Please wait ${Math.ceil(retry)}s before trying again.`
      : "Too many requests. Please try again shortly.";
  }

  if (status === 422) {
    return (
      firstFieldMessage ||
      serverMessage ||
      fallback ||
      "Please check the highlighted fields and try again."
    );
  }

  if (status === 403) return serverMessage || "You don't have access to this.";
  if (status === 404) return serverMessage || "Not found.";
  if (status === 401) return serverMessage || "Your session has expired. Please sign in again.";

  if (status >= 500) return "Something went wrong. Please try again.";

  if (!Number.isFinite(status)) {
    // A fetch() failure (offline, CORS, DNS) surfaces as a TypeError with no
    // HTTP status. Non-API errors thrown by UI code keep their own message.
    const isNetworkFailure =
      error?.name === "TypeError" || /fetch|network|load failed/i.test(rawMessage);

    if (isNetworkFailure) return "Something went wrong. Please try again.";
  }

  return serverMessage || firstFieldMessage || fallback || "Something went wrong. Please try again.";
}
