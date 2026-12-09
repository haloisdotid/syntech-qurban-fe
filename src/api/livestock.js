import { api } from "./client.js"; // eslint-disable-line no-unused-vars

// animal_types -> GET /animal-types
export const getAnimalTypes = () => api("/animal-types");

// breeds -> GET /breeds?animalTypeId=
export const getBreeds = (animalTypeId) => api(`/breeds?animalTypeId=${animalTypeId}`);

// livestock -> GET /livestock?breedId=&status=&code=&maxPrice=&minWeightKg=&maxAgeMonths=
// TODO Level 3 (bonus): isi fungsi ini. `params` berupa object; lewati nilai yang kosong ("" atau null).
export async function getLivestock(params) { // eslint-disable-line no-unused-vars
  throw new Error("TODO Level 3: isi getLivestock() di src/api/livestock.js");
}
