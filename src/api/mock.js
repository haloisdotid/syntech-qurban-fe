// In-browser fake of the workshop API. Same routes, same JSON shapes, same error messages.
// Used when VITE_API_URL=mock, so the exercise keeps working if the real API is down.
import { animalTypes, breeds, livestockSeed } from "./mock-data.js";

const livestock = livestockSeed();
const purchases = [];
const savingsPlans = [];
let seq = 1;
const nextId = (prefix) => `${prefix}_${String(seq++).padStart(4, "0")}`;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const fail = (message) => { throw new Error(message); };

export async function mockApi(path, options = {}) {
  await wait(120);
  const url = new URL(path, "http://mock");
  const q = url.searchParams;
  const method = options.method ?? "GET";
  const body = options.body ?? {};

  if (method === "GET" && url.pathname === "/animal-types") return animalTypes.filter((a) => a.isActive);

  if (method === "GET" && url.pathname === "/breeds") {
    const id = q.get("animalTypeId");
    if (id && !animalTypes.some((a) => a.id === id)) fail(`animalTypeId '${id}' does not exist`);
    return breeds.filter((b) => !id || b.animalTypeId === id);
  }

  if (method === "GET" && url.pathname === "/livestock") {
    const breedId = q.get("breedId");
    if (!breedId) fail("breedId is required");
    if (!breeds.some((b) => b.id === breedId)) fail(`breedId '${breedId}' does not exist`);
    const num = (k) => (q.get(k) === null || q.get(k) === "" ? null : Number(q.get(k)));
    const [lo, hi, wl, wh, age] = ["minPrice", "maxPrice", "minWeightKg", "maxWeightKg", "maxAgeMonths"].map(num);
    const status = q.get("status"), code = q.get("code");
    return livestock.filter((l) =>
      l.breedId === breedId && (!status || l.status === status) &&
      (!code || l.code.toLowerCase().includes(code.toLowerCase())) &&
      (lo === null || l.price >= lo) && (hi === null || l.price <= hi) &&
      (wl === null || l.weightKg >= wl) && (wh === null || l.weightKg <= wh) && (age === null || l.ageMonths <= age));
  }

  if (method === "POST" && url.pathname === "/purchases") {
    const { animalTypeId, breedId, livestockId = null, purchaseType } = body;
    if (!animalTypeId || !breedId || !["cash", "savings"].includes(purchaseType)) fail("Invalid request body");
    const breed = breeds.find((b) => b.id === breedId);
    if (!breed) fail(`breedId '${breedId}' does not exist`);
    if (breed.animalTypeId !== animalTypeId) fail(`breed '${breedId}' does not belong to animal type '${animalTypeId}'`);
    let lockedPrice = breed.standardPrice;
    if (livestockId !== null) {
      const item = livestock.find((l) => l.id === livestockId);
      if (!item) fail(`livestock '${livestockId}' does not exist`);
      if (item.breedId !== breedId) fail("livestock does not belong to this breed");
      if (item.status !== "available") fail(`livestock '${livestockId}' is ${item.status}`);
      lockedPrice = item.price;
    }
    const purchase = { id: nextId("pur"), animalTypeId, breedId, livestockId, purchaseType, lockedPrice, paymentStatus: "unpaid", createdAt: new Date().toISOString() };
    purchases.push(purchase);
    return purchase;
  }

  if (method === "POST" && url.pathname === "/savings-plans") {
    const { purchaseId, targetDate, months } = body;
    if (!purchaseId || !Number.isInteger(months) || months < 1 || months > 12) fail("Invalid request body");
    const date = new Date(targetDate);
    if (!targetDate || Number.isNaN(date.getTime()) || date <= new Date()) fail("Invalid request body");
    const purchase = purchases.find((p) => p.id === purchaseId);
    if (!purchase) fail(`purchase '${purchaseId}' does not exist`);
    if (purchase.purchaseType !== "savings") fail("purchaseType must be 'savings'");
    if (savingsPlans.some((s) => s.purchaseId === purchaseId)) fail("this purchase already has a savings plan");
    const plan = { id: nextId("plan"), purchaseId, targetDate, months, lockedPrice: purchase.lockedPrice, monthlyInstallment: Math.ceil(purchase.lockedPrice / months), createdAt: new Date().toISOString() };
    savingsPlans.push(plan);
    return plan;
  }

  fail("route not found");
}
