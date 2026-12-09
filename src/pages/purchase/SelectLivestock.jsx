// Wireframe step 2 (optional): pick a specific livestock, or skip ("Lewati") to get one allocated later.
import { Navigate, useNavigate } from "react-router-dom";
import StepShell from "../../components/StepShell.jsx";
import LockedPriceBar from "../../components/LockedPriceBar.jsx";
import TodoBox from "../../components/TodoBox.jsx";
import { usePurchase } from "../../store/PurchaseContext.jsx";
import { rupiah } from "../../utils/format.js";

export default function SelectLivestock() {
  const navigate = useNavigate();
  const { breed, skipLivestock, lockedPrice } = usePurchase();

  if (!breed) return <Navigate to="/purchase/type" replace />;

  return (
    <StepShell
      step={2} back="/purchase/type" title="Pilih Ekor Ternak" subtitle={`${breed.name} · ${rupiah(breed.standardPrice)} (opsional)`}
      footer={
        <LockedPriceBar value={lockedPrice}>
          <button className="btn" disabled>Pilih & Lanjut</button>
          <button className="btn ghost" onClick={() => { skipLivestock(); navigate("/purchase/plan"); }}>Lewati — dialokasikan peternak nanti</button>
        </LockedPriceBar>
      }
    >
      <TodoBox level={3}>
        Bonus: tampilkan daftar ekor dari GET /livestock (status available), filter harga, bobot, usia, cari kode,
        lalu aktifkan tombol "Pilih & Lanjut" saat satu ekor dipilih. Tombol Lewati sudah jalan.
      </TodoBox>
    </StepShell>
  );
}
