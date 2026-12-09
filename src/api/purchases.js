import { api } from "./client.js"; // eslint-disable-line no-unused-vars

// purchases -> POST /purchases (harga dikunci dihitung oleh API)
// TODO Level 2: isi fungsi ini. Body: { animalTypeId, breedId, livestockId | null, purchaseType }.
export async function createPurchase(body) { // eslint-disable-line no-unused-vars
  throw new Error("TODO Level 2: isi createPurchase() di src/api/purchases.js");
}

// savings_plans -> POST /savings-plans
// TODO Level 2: isi fungsi ini. Body: { purchaseId, targetDate, months }.
export async function createSavingsPlan(body) { // eslint-disable-line no-unused-vars
  throw new Error("TODO Level 2: isi createSavingsPlan() di src/api/purchases.js");
}
