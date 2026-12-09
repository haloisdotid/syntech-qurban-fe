// State alur Langkah 1-3. Mengubah pilihan sebelumnya harus mereset pilihan sesudahnya.
import { createContext, useContext, useState } from "react";
import { lockedPrice as computeLockedPrice } from "../utils/price.js";

const PurchaseContext = createContext(null);
export const usePurchase = () => useContext(PurchaseContext);

export function PurchaseProvider({ children }) {
  const [animalType, setAnimalType] = useState(null);
  const [breed, setBreed] = useState(null);
  const [livestock, setLivestock] = useState(null);

  function selectAnimalType(type) {
    setAnimalType(type);
    // TODO Level 1: ganti jenis hewan harus mereset ras dan ternak yang sudah dipilih.
  }
  function selectBreed(b) {
    setBreed(b);
    setLivestock(null);
  }
  const selectLivestock = (l) => setLivestock(l);
  const skipLivestock = () => setLivestock(null); // "Lewati": livestockId = null

  const value = {
    animalType, breed, livestock,
    selectAnimalType, selectBreed, selectLivestock, skipLivestock,
    lockedPrice: computeLockedPrice(breed, livestock),
  };
  return <PurchaseContext.Provider value={value}>{children}</PurchaseContext.Provider>;
}
