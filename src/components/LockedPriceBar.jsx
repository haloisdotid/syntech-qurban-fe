import { rupiah } from "../utils/format.js";

// Footer bar: "Harga dikunci" + primary action.
export default function LockedPriceBar({ value, children }) {
  return (
    <div className="locked-bar">
      <div className="locked-row">
        <span className="muted small">🔒 Harga dikunci</span>
        <strong className="price">{rupiah(value)}</strong>
      </div>
      {children}
    </div>
  );
}
