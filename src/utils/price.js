// Aturan harga dikunci: ternak dipilih -> harga ternak itu; dilewati ("Lewati") -> harga standar ras.
export function lockedPrice(breed, livestock) {
  if (!breed) return null;
  return livestock ? livestock.price : breed.standardPrice;
}
