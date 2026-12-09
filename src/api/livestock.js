import { api } from "./client.js"; // eslint-disable-line no-unused-vars

// animal_types -> GET /animal-types
// TODO Level 1: isi fungsi ini. Kembalikan array { id, name, isActive } dari API.
export async function getAnimalTypes() {
  throw new Error("TODO Level 1: isi getAnimalTypes() di src/api/livestock.js");
}

// breeds -> GET /breeds?animalTypeId=
// TODO Level 1: isi fungsi ini. Kembalikan daftar ras untuk satu jenis hewan.
export async function getBreeds(animalTypeId) { // eslint-disable-line no-unused-vars
  throw new Error("TODO Level 1: isi getBreeds() di src/api/livestock.js");
}

// livestock -> GET /livestock?breedId=&status=&code=&maxPrice=&minWeightKg=&maxAgeMonths=
// TODO Level 3 (bonus): isi fungsi ini. `params` berupa object; lewati nilai yang kosong ("" atau null).
export async function getLivestock(params) { // eslint-disable-line no-unused-vars
  throw new Error("TODO Level 3: isi getLivestock() di src/api/livestock.js");
}
