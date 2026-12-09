import { Link } from "react-router-dom";

// Phone-sized frame shared by every step of the wizard.
export default function StepShell({ step, title, subtitle, back, footer, children }) {
  return (
    <div className="phone">
      <header className="phone-header">
        {back ? <Link to={back} className="back" aria-label="Kembali">‹</Link> : <span className="back" />}
        <strong>Beli Qurban</strong>
        <span className="muted small">Langkah {step} dari 3</span>
      </header>
      <div className="progress">
        {[1, 2, 3].map((n) => <span key={n} className={n <= step ? "on" : ""} />)}
      </div>
      <main className="phone-body">
        <h1>{title}</h1>
        {subtitle && <p className="muted">{subtitle}</p>}
        {children}
      </main>
      {footer && <footer className="phone-footer">{footer}</footer>}
    </div>
  );
}
