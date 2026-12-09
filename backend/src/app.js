import express from "express";
import cors from "cors";
import { animalTypes, breeds, livestockSeed } from "./data.js";

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  // ---- in-memory state (tx_* tables)
  let livestock = livestockSeed();
  let purchases = [];
  let savingsPlans = [];
  let seq = 1;
  const nextId = (prefix) => `${prefix}_${String(seq++).padStart(4, "0")}`;

  const fail = (res, status, code, message, details) =>
    res.status(status).json({ error: { code, message, ...(details ? { details } : {}) } });

  // ---- health
  app.get("/health", (_req, res) => res.json({ status: "ok" }));

  // ---- master data (read only)
  app.get("/animal-types", (_req, res) => res.json({ data: animalTypes.filter((a) => a.isActive) }));

  app.get("/breeds", (req, res) => {
    const { animalTypeId } = req.query;
    if (animalTypeId && !animalTypes.some((a) => a.id === animalTypeId))
      return fail(res, 404, "ANIMAL_TYPE_NOT_FOUND", `animalTypeId '${animalTypeId}' does not exist`);
    res.json({ data: breeds.filter((b) => !animalTypeId || b.animalTypeId === animalTypeId) });
  });

  app.get("/livestock", (req, res) => {
    const { breedId, status, code, minPrice, maxPrice, minWeightKg, maxWeightKg, maxAgeMonths } = req.query;
    if (!breedId) return fail(res, 400, "VALIDATION_ERROR", "breedId is required");
    if (!breeds.some((b) => b.id === breedId)) return fail(res, 404, "BREED_NOT_FOUND", `breedId '${breedId}' does not exist`);
    const num = (v) => (v === undefined || v === "" ? null : Number(v));
    const [lo, hi, wl, wh, age] = [minPrice, maxPrice, minWeightKg, maxWeightKg, maxAgeMonths].map(num);
    const data = livestock.filter((l) =>
      l.breedId === breedId &&
      (!status || l.status === status) &&
      (!code || l.code.toLowerCase().includes(String(code).toLowerCase())) &&
      (lo === null || l.price >= lo) && (hi === null || l.price <= hi) &&
      (wl === null || l.weightKg >= wl) && (wh === null || l.weightKg <= wh) &&
      (age === null || l.ageMonths <= age));
    res.json({ data, meta: { total: data.length } });
  });

  app.get("/livestock/:id", (req, res) => {
    const item = livestock.find((l) => l.id === req.params.id);
    if (!item) return fail(res, 404, "LIVESTOCK_NOT_FOUND", `livestock '${req.params.id}' does not exist`);
    res.json({ data: item });
  });

  // ---- purchases (tx_beli_qurban)
  // Locked price rule: pick a livestock -> its price; skip ("Lewati") -> the breed's standardPrice.
  app.post("/purchases", (req, res) => {
    const { animalTypeId, breedId, livestockId = null, purchaseType } = req.body ?? {};
    const problems = [];
    if (!animalTypeId) problems.push({ field: "animalTypeId", message: "required" });
    if (!breedId) problems.push({ field: "breedId", message: "required" });
    if (!["cash", "savings"].includes(purchaseType)) problems.push({ field: "purchaseType", message: "must be 'cash' or 'savings'" });
    if (problems.length) return fail(res, 400, "VALIDATION_ERROR", "Invalid request body", problems);

    const type = animalTypes.find((a) => a.id === animalTypeId);
    if (!type) return fail(res, 404, "ANIMAL_TYPE_NOT_FOUND", `animalTypeId '${animalTypeId}' does not exist`);
    const breed = breeds.find((b) => b.id === breedId);
    if (!breed) return fail(res, 404, "BREED_NOT_FOUND", `breedId '${breedId}' does not exist`);
    if (breed.animalTypeId !== animalTypeId)
      return fail(res, 422, "BREED_TYPE_MISMATCH", `breed '${breedId}' does not belong to animal type '${animalTypeId}'`);

    let lockedPrice = breed.standardPrice;
    let chosen = null;
    if (livestockId !== null) {
      chosen = livestock.find((l) => l.id === livestockId);
      if (!chosen) return fail(res, 404, "LIVESTOCK_NOT_FOUND", `livestock '${livestockId}' does not exist`);
      if (chosen.breedId !== breedId) return fail(res, 422, "LIVESTOCK_BREED_MISMATCH", "livestock does not belong to this breed");
      if (chosen.status !== "available") return fail(res, 409, "LIVESTOCK_NOT_AVAILABLE", `livestock '${livestockId}' is ${chosen.status}`);
      lockedPrice = chosen.price; // livestock is NOT reserved: many attendees share one instance
    }
    const purchase = {
      id: nextId("pur"), animalTypeId, breedId, livestockId, purchaseType,
      lockedPrice, paymentStatus: "unpaid", createdAt: new Date().toISOString(),
    };
    purchases.push(purchase);
    res.status(201).json({ data: purchase });
  });

  app.get("/purchases/:id", (req, res) => {
    const p = purchases.find((x) => x.id === req.params.id);
    if (!p) return fail(res, 404, "PURCHASE_NOT_FOUND", `purchase '${req.params.id}' does not exist`);
    res.json({ data: p });
  });

  // ---- savings plans (tx_tabungan_qurban)
  app.post("/savings-plans", (req, res) => {
    const { purchaseId, targetDate, months } = req.body ?? {};
    const problems = [];
    if (!purchaseId) problems.push({ field: "purchaseId", message: "required" });
    if (!Number.isInteger(months) || months < 1 || months > 12) problems.push({ field: "months", message: "must be an integer from 1 to 12" });
    const date = new Date(targetDate);
    if (!targetDate || Number.isNaN(date.getTime())) problems.push({ field: "targetDate", message: "must be a valid date (YYYY-MM-DD)" });
    else if (date <= new Date()) problems.push({ field: "targetDate", message: "must be in the future" });
    if (problems.length) return fail(res, 400, "VALIDATION_ERROR", "Invalid request body", problems);

    const purchase = purchases.find((p) => p.id === purchaseId);
    if (!purchase) return fail(res, 404, "PURCHASE_NOT_FOUND", `purchase '${purchaseId}' does not exist`);
    if (purchase.purchaseType !== "savings") return fail(res, 422, "NOT_A_SAVINGS_PURCHASE", "purchaseType must be 'savings'");
    if (savingsPlans.some((s) => s.purchaseId === purchaseId)) return fail(res, 409, "PLAN_ALREADY_EXISTS", "this purchase already has a savings plan");

    const plan = {
      id: nextId("plan"), purchaseId, targetDate, months,
      lockedPrice: purchase.lockedPrice,
      monthlyInstallment: Math.ceil(purchase.lockedPrice / months),
      createdAt: new Date().toISOString(),
    };
    savingsPlans.push(plan);
    res.status(201).json({ data: plan });
  });

  app.get("/savings-plans/:id", (req, res) => {
    const s = savingsPlans.find((x) => x.id === req.params.id);
    if (!s) return fail(res, 404, "PLAN_NOT_FOUND", `savings plan '${req.params.id}' does not exist`);
    res.json({ data: s });
  });

  // ---- workshop helper: clear transactions and restore livestock
  app.post("/admin/reset", (_req, res) => {
    livestock = livestockSeed(); purchases = []; savingsPlans = []; seq = 1;
    res.json({ data: { reset: true } });
  });

  app.use((_req, res) => fail(res, 404, "NOT_FOUND", "route not found"));
  app.use((err, _req, res, _next) => {
    if (err.type === "entity.parse.failed") return fail(res, 400, "INVALID_JSON", "request body is not valid JSON");
    console.error(err);
    fail(res, 500, "INTERNAL_ERROR", "unexpected error");
  });
  return app;
}
