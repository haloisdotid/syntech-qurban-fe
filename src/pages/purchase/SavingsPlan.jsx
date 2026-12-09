// Step 3: turn the locked price into a monthly savings plan.
import { Navigate } from "react-router-dom";
import StepShell from "../../components/StepShell.jsx";
import LockedPriceBar from "../../components/LockedPriceBar.jsx";
import TodoBox from "../../components/TodoBox.jsx";
import { usePurchase } from "../../store/PurchaseContext.jsx";

export default function SavingsPlan() {
  const { breed, livestock, lockedPrice } = usePurchase();

  if (!breed) return <Navigate to="/purchase/type" replace />;

  return (
    <StepShell
      step={3} back="/purchase/livestock" title="Atur Target & Rencana" subtitle={`${breed.name}${livestock ? " · " + livestock.code : ""}`}
      footer={<LockedPriceBar value={lockedPrice}><button className="btn" disabled>Buat rencana tabungan</button></LockedPriceBar>}
    >
      <TodoBox level={2}>
        Tulis user story + acceptance criteria dulu. Lalu bangun form: tanggal target, jumlah bulan (1–12),
        cicilan per bulan (utils/installment.js), dan kirim lewat createPurchase() lalu createSavingsPlan().
      </TodoBox>
    </StepShell>
  );
}
