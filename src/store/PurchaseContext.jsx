// User flow state for Step 1-3. Changing an earlier choice must reset the later ones.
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
    // TODO Level 1: changing the animal type must reset the chosen breed and livestock.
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
