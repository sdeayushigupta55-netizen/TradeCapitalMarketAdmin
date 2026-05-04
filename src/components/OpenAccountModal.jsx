import { useEffect, useState } from "react";
import { X } from "lucide-react";

export default function OpenAccountModal({ open, onClose }) {
  const [step, setStep] = useState(1);
  const [kind, setKind] = useState("real");

  useEffect(() => {
    if (!open) {
      setStep(1);
      setKind("real");
      return;
    }
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <button type="button" className="open-account-backdrop" aria-label="Close" onClick={onClose} />
      <div className="open-account-panel" role="dialog" aria-modal="true" aria-labelledby="open-account-title">
        <div className="open-account-panel-inner">
          <header className="open-account-header">
            <button type="button" className="open-account-close" aria-label="Close" onClick={onClose}>
              <X size={22} strokeWidth={2} />
            </button>
            <h2 id="open-account-title" className="open-account-title">
              Open Account
            </h2>
          </header>

          <div className="open-account-stepper" aria-hidden>
            <StepDot n={1} label="Server Type" active={step >= 1} done={step > 1} />
            <StepLine active={step > 1} />
            <StepDot n={2} label="Account Type" active={step >= 2} done={step > 2} />
            <StepLine active={step > 2} />
            <StepDot n={3} label="Account Details" active={step >= 3} done={false} />
          </div>

          <div className="open-account-cards">
            <button
              type="button"
              className={`open-account-card${kind === "real" ? " is-selected" : ""}`}
              onClick={() => setKind("real")}
            >
              <div className="open-account-card-title">Real Accounts</div>
              <p className="open-account-card-desc">Trade with real money and withdraw any profit you may make.</p>
            </button>
            <button
              type="button"
              className={`open-account-card${kind === "demo" ? " is-selected" : ""}`}
              onClick={() => setKind("demo")}
            >
              <div className="open-account-card-title">Demo Accounts</div>
              <p className="open-account-card-desc">Risk-free account. Trade with virtual money.</p>
            </button>
          </div>

          <div className="open-account-footer">
            <button
              type="button"
              className="open-account-next"
              onClick={() => {
                if (step < 3) setStep((s) => s + 1);
                else onClose();
              }}
            >
              {step < 3 ? "Next Step →" : "Finish"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function StepDot({ n, label, active, done }) {
  const on = active || done;
  return (
    <div className="open-account-step">
      <div
        className={`open-account-step-circle${on ? " is-active" : ""}`}
        style={{
          background: on ? "var(--color-accent)" : "var(--color-accent-ghost)",
          color: on ? "var(--color-accent-contrast)" : "var(--color-text-muted)",
        }}
      >
        {n}
      </div>
      <span className="open-account-step-label">{label}</span>
    </div>
  );
}

function StepLine({ active }) {
  return (
    <div
      className="open-account-step-line"
      style={{
        background: active ? "var(--color-accent)" : "var(--color-border)",
      }}
    />
  );
}
