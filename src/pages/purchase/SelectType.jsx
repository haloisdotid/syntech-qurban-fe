// Wireframe step 1: pick animal type, then breed (price shown). Breeds depend on the animal type (1:n).
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import StepShell from "../../components/StepShell.jsx";
import LockedPriceBar from "../../components/LockedPriceBar.jsx";
import TodoBox from "../../components/TodoBox.jsx";
import { getAnimalTypes } from "../../api/livestock.js";
import { usePurchase } from "../../store/PurchaseContext.jsx";
import { rupiah } from "../../utils/format.js";

export default function SelectType() {
  const navigate = useNavigate();
  const { animalType, breed, selectAnimalType, selectBreed, lockedPrice } = usePurchase();
  const [animalTypes, setAnimalTypes] = useState([]);
  const [breeds, setBreeds] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAnimalTypes().then(setAnimalTypes).catch((e) => setError(e.message));
  }, []);

  // TODO Level 1: load the breeds when animalType changes (getBreeds(animalType.id)); clear them when none is picked.

  const canContinue = true; // TODO Level 1: Lanjut stays disabled until a breed is picked.

  return (
    <StepShell
      step={1} title="Pilih Jenis Qurban" subtitle="Menentukan harga yang dikunci"
      footer={
        <LockedPriceBar value={lockedPrice}>
          <button className="btn" disabled={!canContinue} onClick={() => navigate("/purchase/livestock")}>Lanjut</button>
        </LockedPriceBar>
      }
    >
      {error && <div className="error">{error}</div>}
      <div className="section-label">Spesies</div>
      <div className="grid3">
        {animalTypes.map((t) => (
          <button key={t.id} className={"option" + (animalType?.id === t.id ? " selected" : "")} onClick={() => selectAnimalType(t)}>
            {t.name}
          </button>
        ))}
      </div>

      <div className="section-label">{animalType ? `Ras: ${breeds.length} pilihan untuk ${animalType.name}` : "Ras"}</div>
      {!animalType && <p className="muted small">Pilih spesies dulu untuk melihat pilihan ras dan harganya.</p>}
      {animalType && breeds.length === 0 && !error && <TodoBox level={1}>Ras belum tampil. Isi efek untuk memuat ras dari API.</TodoBox>}
      {breeds.map((b) => (
        <button key={b.id} className={"breed" + (breed?.id === b.id ? " selected" : "")} onClick={() => selectBreed(b)}>
          <span>{b.name}<small>{b.minWeightKg}–{b.maxWeightKg} kg</small></span>
          <strong>{rupiah(b.standardPrice)}</strong>
        </button>
      ))}
    </StepShell>
  );
}
