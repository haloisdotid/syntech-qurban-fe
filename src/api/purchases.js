import { api } from "./client.js"; // eslint-disable-line no-unused-vars

// tx_beli_qurban -> POST /purchases
// TODO Level 2: implement. Body: { animalTypeId, breedId, livestockId | null, purchaseType }.
export async function createPurchase(body) { // eslint-disable-line no-unused-vars
  throw new Error("TODO Level 2: implement createPurchase() in src/api/purchases.js");
}

// tx_tabungan_qurban -> POST /savings-plans
// TODO Level 2: implement. Body: { purchaseId, targetDate, months }.
export async function createSavingsPlan(body) { // eslint-disable-line no-unused-vars
  throw new Error("TODO Level 2: implement createSavingsPlan() in src/api/purchases.js");
}
