import { env } from "@/shared/config/env";

/**
 * Thin fetch wrapper: base URL, JSON, timeout, optional caller AbortSignal.
 * Resolves with { ok, status, data } and does not throw on HTTP errors (data is always an object).
 * Network failures / timeouts / aborts still throw, so callers can show a connection error.
 */
async function request(path, { method = "GET", body, headers, signal } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), env.apiTimeoutMs);
  const abort = () => controller.abort();

  if (signal?.aborted) abort();
  else signal?.addEventListener("abort", abort, { once: true });

  try {
    const hasBody = body !== undefined;
    const response = await fetch(`${env.apiBaseUrl}${path}`, {
      method,
      headers: {
        Accept: "application/json",
        ...(hasBody && { "Content-Type": "application/json" }),
        ...headers,
      },
      body: hasBody ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    const data = (await response.json().catch(() => null)) ?? {};
    return { ok: response.ok, status: response.status, data };
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", abort);
  }
}

export const httpClient = {
  get: (path, options) => request(path, { ...options, method: "GET" }),
  post: (path, body, options) => request(path, { ...options, method: "POST", body }),
  put: (path, body, options) => request(path, { ...options, method: "PUT", body }),
  patch: (path, body, options) => request(path, { ...options, method: "PATCH", body }),
  delete: (path, options) => request(path, { ...options, method: "DELETE" }),
};
