// IA -> wizard routes: Step 1 (type & breed) -> Step 2 (livestock, optional) -> Step 3 (savings plan)
import { Navigate, Route, Routes } from "react-router-dom";
import { PurchaseProvider } from "./store/PurchaseContext.jsx";
import SelectType from "./pages/purchase/SelectType.jsx";
import SelectLivestock from "./pages/purchase/SelectLivestock.jsx";
import SavingsPlan from "./pages/purchase/SavingsPlan.jsx";

export default function App() {
  return (
    <PurchaseProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/purchase/type" replace />} />
        <Route path="/purchase/type" element={<SelectType />} />
        <Route path="/purchase/livestock" element={<SelectLivestock />} />
        <Route path="/purchase/plan" element={<SavingsPlan />} />
      </Routes>
    </PurchaseProvider>
  );
}
