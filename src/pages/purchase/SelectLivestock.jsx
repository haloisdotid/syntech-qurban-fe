// Wireframe step 2 (optional): pick a specific livestock, or skip ("Lewati") to get one allocated later.
import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import StepShell from "../../components/StepShell.jsx";
import LockedPriceBar from "../../components/LockedPriceBar.jsx";
import { getLivestock } from "../../api/livestock.js";
import { usePurchase } from "../../store/PurchaseContext.jsx";
import { rupiah } from "../../utils/format.js";

export default function SelectLivestock() {
  const navigate = useNavigate();
  const { breed, livestock, selectLivestock, skipLivestock, lockedPrice } = usePurchase();
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ code: "", maxPrice: "", minWeightKg: "", maxAgeMonths: "" });

  useEffect(() => {
    if (!breed) return;
    getLivestock({ breedId: breed.id, status: "available", ...filters })
      .then(setItems)
      .catch((e) => setError(e.message));
  }, [breed, filters]);

  if (!breed) return <Navigate to="/purchase/type" replace />;
  const set = (key) => (e) => setFilters((f) => ({ ...f, [key]: e.target.value }));

  return (
    <StepShell
      step={2} back="/purchase/type" title="Pilih Ekor Ternak" subtitle={`${breed.name} · ${rupiah(breed.standardPrice)} (opsional)`}
      footer={
        <LockedPriceBar value={lockedPrice}>
          <button className="btn" disabled={!livestock} onClick={() => navigate("/purchase/plan")}>Pilih & Lanjut</button>
          <button className="btn ghost" onClick={() => { skipLivestock(); navigate("/purchase/plan"); }}>Lewati — dialokasikan peternak nanti</button>
        </LockedPriceBar>
      }
    >
      {error && <div className="error">{error}</div>}
      <label className="field">Cari kode<input value={filters.code} onChange={set("code")} placeholder="mis. 0007" /></label>
      <div className="filters">
        <label className="field">Harga maks (Rp)<input type="number" value={filters.maxPrice} onChange={set("maxPrice")} /></label>
        <label className="field">Bobot min (kg)<input type="number" value={filters.minWeightKg} onChange={set("minWeightKg")} /></label>
        <label className="field">Usia maks (bln)<input type="number" value={filters.maxAgeMonths} onChange={set("maxAgeMonths")} /></label>
      </div>
      <div className="section-label">{items.length} ekor tersedia</div>
      {items.map((l) => (
        <button key={l.id} className={"card" + (livestock?.id === l.id ? " selected" : "")} onClick={() => selectLivestock(l)}>
          <span><strong>{l.code}</strong><br /><span className="muted small">{l.weightKg} kg · {Math.floor(l.ageMonths / 12)} th {l.ageMonths % 12} bl</span></span>
          <strong>{rupiah(l.price)}</strong>
        </button>
      ))}
    </StepShell>
  );
}
