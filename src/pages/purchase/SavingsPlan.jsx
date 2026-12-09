// Step 3: turn the locked price into a monthly savings plan.
import { useState } from "react";
import { Navigate } from "react-router-dom";
import StepShell from "../../components/StepShell.jsx";
import LockedPriceBar from "../../components/LockedPriceBar.jsx";
import { createPurchase, createSavingsPlan } from "../../api/purchases.js";
import { usePurchase } from "../../store/PurchaseContext.jsx";
import { monthlyInstallment } from "../../utils/installment.js";
import { rupiah } from "../../utils/format.js";

export default function SavingsPlan() {
  const { animalType, breed, livestock, lockedPrice } = usePurchase();
  const [months, setMonths] = useState(6);
  const [targetDate, setTargetDate] = useState("");
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  if (!breed) return <Navigate to="/purchase/type" replace />;
  const installment = monthlyInstallment(lockedPrice, Number(months));

  async function submit() {
    setSaving(true); setError(null);
    try {
      const purchase = await createPurchase({
        animalTypeId: animalType.id, breedId: breed.id, livestockId: livestock?.id ?? null, purchaseType: "savings",
      });
      setPlan(await createSavingsPlan({ purchaseId: purchase.id, targetDate, months: Number(months) }));
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <StepShell
      step={3} back="/purchase/livestock" title="Atur Target & Rencana" subtitle={`${breed.name}${livestock ? " · " + livestock.code : ""}`}
      footer={
        <LockedPriceBar value={lockedPrice}>
          <button className="btn" disabled={!targetDate || saving || plan} onClick={submit}>{saving ? "Menyimpan…" : "Buat rencana tabungan"}</button>
        </LockedPriceBar>
      }
    >
      {error && <div className="error">{error}</div>}
      <label className="field">Tanggal target (Idul Adha)<input type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} /></label>
      <label className="field">Jumlah bulan
        <select value={months} onChange={(e) => setMonths(e.target.value)}>
          {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => <option key={m} value={m}>{m} bulan</option>)}
        </select>
      </label>
      <p>Cicilan per bulan: <strong>{rupiah(installment)}</strong></p>
      {plan && (
        <div className="success">
          ✅ Rencana tersimpan ({plan.id}). Cicilan {rupiah(plan.monthlyInstallment)} × {plan.months} bulan, harga dikunci {rupiah(plan.lockedPrice)}.
        </div>
      )}
    </StepShell>
  );
}
