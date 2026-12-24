export function validHost(host) {
  if (host.length > 253 || (!host.includes(".") && host !== "localhost")) return false;
  if (!host.split(".").every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))) return false;
  try {
    return new URL("https://" + host).hostname === host;
  } catch {
    return false;
  }
}

export function normalizeDomain(host) {
  const lower = host.toLowerCase();
  const domain = lower.slice(4);
  return lower.startsWith("www.") && domain.includes(".") && validHost(domain)
    && !/^\d+\.\d+\.\d+\.\d+$/.test(domain) ? domain : lower;
}

export function uniqueDomains(hosts) {
  const unique = new Map();
  for (const host of hosts) {
    const key = normalizeDomain(host);
    unique.set(key, normalizeDomain(key) === key ? key : host.toLowerCase());
  }
  return [...unique.values()];
}
