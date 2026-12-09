// Base URL comes from .env (VITE_API_URL).
// VITE_API_URL=mock  -> use the in-browser fake API (src/api/mock.js), no network needed.
import { mockApi } from "./mock.js";

const BASE = import.meta.env?.VITE_API_URL ?? "mock";

export async function api(path, options = {}) {
  if (BASE === "mock") return mockApi(path, options);
  const res = await fetch(BASE + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error?.message ?? "Request failed");
  return json.data;
}
