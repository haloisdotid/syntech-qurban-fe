// Base URL comes from .env (VITE_API_URL). Every endpoint call goes through api().
const BASE = import.meta.env?.VITE_API_URL ?? "http://localhost:3000";

export async function api(path, options = {}) {
  const res = await fetch(BASE + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error?.message ?? "Request failed");
  return json.data;
}
