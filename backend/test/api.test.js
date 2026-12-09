import { test } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";

async function withServer(fn) {
  const server = createApp().listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  const call = async (path, opts = {}) => {
    const r = await fetch(base + path, { headers: { "content-type": "application/json" }, ...opts, body: opts.body && JSON.stringify(opts.body) });
    return { status: r.status, body: await r.json() };
  };
  try { await fn(call); } finally { server.close(); }
}

test("master data", () => withServer(async (call) => {
  assert.equal((await call("/animal-types")).body.data.length, 3);
  const breeds = (await call("/breeds?animalTypeId=cattle")).body.data;
  assert.deepEqual(breeds.map((b) => b.name), ["Limousin", "Brahman", "Peranakan Ongole"]);
  assert.equal((await call("/breeds?animalTypeId=nope")).status, 404);
}));

test("livestock filters", () => withServer(async (call) => {
  assert.equal((await call("/livestock")).status, 400);
  const all = (await call("/livestock?breedId=cattle-limousin&status=available")).body.data;
  assert.ok(all.length > 0 && all.every((l) => l.status === "available"));
  const heavy = (await call("/livestock?breedId=cattle-limousin&minWeightKg=330")).body.data;
  assert.ok(heavy.every((l) => l.weightKg >= 330));
  const byCode = (await call("/livestock?breedId=cattle-limousin&code=0003")).body.data;
  assert.equal(byCode.length, 1);
}));

test("locked price: livestock price vs skip uses breed standardPrice", () => withServer(async (call) => {
  const l = (await call("/livestock?breedId=cattle-limousin&status=available")).body.data[0];
  const a = await call("/purchases", { method: "POST", body: { animalTypeId: "cattle", breedId: "cattle-limousin", livestockId: l.id, purchaseType: "savings" } });
  assert.equal(a.status, 201); assert.equal(a.body.data.lockedPrice, l.price);
  const b = await call("/purchases", { method: "POST", body: { animalTypeId: "cattle", breedId: "cattle-limousin", purchaseType: "savings" } });
  assert.equal(b.body.data.lockedPrice, 24500000);
}));

test("purchase validation", () => withServer(async (call) => {
  assert.equal((await call("/purchases", { method: "POST", body: {} })).body.error.code, "VALIDATION_ERROR");
  assert.equal((await call("/purchases", { method: "POST", body: { animalTypeId: "goat", breedId: "cattle-limousin", purchaseType: "cash" } })).status, 422);
  const res = (await call("/livestock?breedId=cattle-limousin&status=reserved")).body.data[0];
  assert.equal((await call("/purchases", { method: "POST", body: { animalTypeId: "cattle", breedId: "cattle-limousin", livestockId: res.id, purchaseType: "cash" } })).status, 409);
}));

test("savings plan installment", () => withServer(async (call) => {
  const p = (await call("/purchases", { method: "POST", body: { animalTypeId: "cattle", breedId: "cattle-limousin", purchaseType: "savings" } })).body.data;
  const plan = await call("/savings-plans", { method: "POST", body: { purchaseId: p.id, targetDate: "2099-06-01", months: 6 } });
  assert.equal(plan.status, 201);
  assert.equal(plan.body.data.monthlyInstallment, Math.ceil(24500000 / 6));
  assert.equal((await call("/savings-plans", { method: "POST", body: { purchaseId: p.id, targetDate: "2099-06-01", months: 6 } })).status, 409);
  assert.equal((await call("/savings-plans", { method: "POST", body: { purchaseId: p.id, targetDate: "2000-01-01", months: 6 } })).status, 400);
  const cash = (await call("/purchases", { method: "POST", body: { animalTypeId: "cattle", breedId: "cattle-limousin", purchaseType: "cash" } })).body.data;
  assert.equal((await call("/savings-plans", { method: "POST", body: { purchaseId: cash.id, targetDate: "2099-06-01", months: 6 } })).status, 422);
}));
