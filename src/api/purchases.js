import { api } from "./client.js";

// purchases -> POST /purchases (harga dikunci dihitung oleh API)
export const createPurchase = (body) => api("/purchases", { method: "POST", body });

// savings_plans -> POST /savings-plans
export const createSavingsPlan = (body) => api("/savings-plans", { method: "POST", body });
