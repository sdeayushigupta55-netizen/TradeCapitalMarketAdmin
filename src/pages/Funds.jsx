import { useState } from "react";
import { BarChart3, Layers, Network, Wallet } from "lucide-react";

const SUMMARY = [
  { label: "FUNDING", value: "0.00 USD", icon: Wallet },
  { label: "PARTNER", value: "0.00 USD", icon: Network },
  { label: "SOCIAL", value: "0.00 USD", icon: Layers },
  { label: "INVEST", value: "0.00 USD", icon: BarChart3 },
];

const DEPOSITS = [
  { title: "USD Tether", sub: "TRC20", cur: "USD CURRENCY", fee: "0% + 0 USD FEE", min: "25 USD MINIMUM", time: "1 Hours PROCESSING TIME", letter: "T" },
  { title: "Bank Transfer", sub: "Wire", cur: "USD CURRENCY", fee: "0% + 0 USD FEE", min: "100 USD MINIMUM", time: "24 Hours PROCESSING TIME", letter: "B" },
  { title: "UPI", sub: "Instant", cur: "INR CURRENCY", fee: "0% + 0 INR FEE", min: "500 INR MINIMUM", time: "15 Minutes PROCESSING TIME", letter: "U" },
];

const TABS = ["Deposit", "Withdraw", "Transfer", "Payment Methods"];

export default function Funds() {
  const [tab, setTab] = useState(0);

  return (
    <div>
      <section
        style={{
          background: "var(--color-summary-strip)",
          borderRadius: 14,
          padding: "20px 16px 24px",
          marginBottom: 24,
          border: "1px solid var(--color-border-soft)",
        }}
      >
        <div className="funds-summary-grid">
          {SUMMARY.map((s) => (
            <div
              key={s.label}
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: 12,
                padding: "18px 16px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  margin: "0 auto 12px",
                  borderRadius: "50%",
                  background: "var(--color-info-bg)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--color-accent)",
                }}
              >
                <s.icon size={22} strokeWidth={2} />
              </div>
              <div style={{ fontWeight: 800, fontSize: "1.1rem", color: "var(--color-text)" }}>{s.value}</div>
              <div style={{ marginTop: 6, fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.08em", color: "var(--color-text-muted)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="funds-tabs-row" style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 8, borderBottom: "1px solid var(--color-border-soft)" }}>
        {TABS.map((t, i) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(i)}
            style={{
              border: "none",
              background: "transparent",
              padding: "12px 18px",
              fontWeight: 600,
              fontSize: "0.9rem",
              cursor: "pointer",
              color: tab === i ? "var(--color-accent)" : "var(--color-text-muted)",
              borderBottom: tab === i ? "3px solid var(--color-accent)" : "3px solid transparent",
              marginBottom: -1,
            }}
          >
            {t}
          </button>
        ))}
      </div>

      <h2 style={{ margin: "20px 0 16px", fontSize: "1.2rem", fontWeight: 800, color: "var(--color-text)" }}>Deposit Methods</h2>

      <div className="table-scroll">
        <table className="funds-table" style={{ width: "100%", minWidth: 720, borderCollapse: "collapse", fontSize: "0.8125rem" }}>
          <thead>
            <tr style={{ color: "var(--color-text-muted)", textAlign: "left" }}>
              <th style={{ padding: "10px 12px", fontWeight: 600 }}>Method</th>
              <th style={{ padding: "10px 12px", fontWeight: 600 }}>Currency</th>
              <th style={{ padding: "10px 12px", fontWeight: 600 }}>Fee</th>
              <th style={{ padding: "10px 12px", fontWeight: 600 }}>Minimum</th>
              <th style={{ padding: "10px 12px", fontWeight: 600 }}>Processing</th>
              <th style={{ padding: "10px 12px", fontWeight: 600 }} />
            </tr>
          </thead>
          <tbody>
            {DEPOSITS.map((row) => (
              <tr key={row.title} style={{ borderTop: "1px solid var(--color-border-soft)", color: "var(--color-text)" }}>
                <td style={{ padding: "14px 12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        background: "var(--color-info-bg)",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 800,
                        color: "var(--color-accent)",
                      }}
                    >
                      {row.letter}
                    </span>
                    <div>
                      <div style={{ fontWeight: 700 }}>{row.title}</div>
                      <div style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>{row.sub}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "14px 12px", color: "var(--color-text-muted)" }}>{row.cur}</td>
                <td style={{ padding: "14px 12px", color: "var(--color-text-muted)" }}>{row.fee}</td>
                <td style={{ padding: "14px 12px", color: "var(--color-text-muted)" }}>{row.min}</td>
                <td style={{ padding: "14px 12px", color: "var(--color-text-muted)" }}>{row.time}</td>
                <td style={{ padding: "14px 12px", textAlign: "right" }}>
                  <button
                    type="button"
                    style={{
                      border: "none",
                      borderRadius: 8,
                      padding: "8px 16px",
                      fontWeight: 600,
                      fontSize: "0.8125rem",
                      cursor: "pointer",
                      background: "var(--color-accent)",
                      color: "var(--color-accent-contrast)",
                    }}
                  >
                    Deposit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        style={{
          marginTop: 20,
          padding: "14px 16px",
          borderRadius: 10,
          background: "var(--color-warn-bg)",
          border: "1px solid var(--color-warn-border)",
          fontSize: "0.875rem",
          color: "var(--color-text-muted)",
          display: "flex",
          gap: 12,
          alignItems: "flex-start",
        }}
      >
        <span aria-hidden style={{ fontSize: "1.1rem" }}>
          ⚠️
        </span>
        <span>
          We do not accept third-party payments. Please ensure that you are using a credit/debit card, bank account, or
          e-wallet account under your name.
        </span>
      </div>
      <p style={{ marginTop: 16, fontSize: "0.75rem", color: "var(--color-text-muted)", lineHeight: 1.5 }}>
        Processing times are estimates. Availability of methods may vary by region.
      </p>
    </div>
  );
}
