import { api } from "./client.js"; // eslint-disable-line no-unused-vars

// md_jenis_hewan -> GET /animal-types
// TODO Level 1: implement. Returns an array of { id, name, isActive }.
export async function getAnimalTypes() {
  throw new Error("TODO Level 1: implement getAnimalTypes() in src/api/livestock.js");
}

// md_jenis_ternak -> GET /breeds?animalTypeId=
// TODO Level 1: implement. Returns the breeds of one animal type.
export async function getBreeds(animalTypeId) { // eslint-disable-line no-unused-vars
  throw new Error("TODO Level 1: implement getBreeds() in src/api/livestock.js");
}

// md_kode_ternak -> GET /livestock?breedId=&status=&code=&maxPrice=&minWeightKg=&maxAgeMonths=
// TODO Level 3 (bonus): implement. `params` is an object; skip empty values.
export async function getLivestock(params) { // eslint-disable-line no-unused-vars
  throw new Error("TODO Level 3: implement getLivestock() in src/api/livestock.js");
}
