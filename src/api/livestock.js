import { api } from "./client.js"; // eslint-disable-line no-unused-vars

// animal_types -> GET /animal-types
export const getAnimalTypes = () => api("/animal-types");

// breeds -> GET /breeds?animalTypeId=
export const getBreeds = (animalTypeId) => api(`/breeds?animalTypeId=${animalTypeId}`);

// livestock -> GET /livestock?breedId=&status=&code=&maxPrice=&minWeightKg=&maxAgeMonths=
export function getLivestock(params) {
  const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== "" && v != null));
  return api(`/livestock?${qs}`);
}
