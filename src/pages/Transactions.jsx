import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

export default function Transactions() {
  return (
    <div>
      <h1 style={{ margin: "0 0 8px", fontSize: "1.35rem", fontWeight: 800, color: "var(--color-text)" }}>Transactions</h1>
      <p style={{ margin: "0 0 20px", color: "var(--color-text-muted)", fontSize: "0.9rem" }}>Review deposits, withdrawals, and transfers across your accounts.</p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 18 }}>
        {["Wallet Transactions", "Account Transactions",].map((t, i) => (
          <button
            key={t}
            type="button"
            style={{
              border: "none",
              borderRadius: 999,
              padding: "8px 16px",
              fontWeight: 600,
              fontSize: "0.8125rem",
              cursor: "pointer",
              background: i === 0 ? "var(--color-accent)" : "var(--color-accent-ghost)",
              color: i === 0 ? "var(--color-accent-contrast)" : "var(--color-text)",
            }}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="table-scroll">
        <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse", background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: 12, overflow: "hidden" }}>
          <thead>
            <tr style={{ color: "var(--color-text-muted)", textAlign: "left", fontSize: "0.78rem" }}>
              {["Type", "Reference", "Amount", "Status", "Date"].map((h) => (
                <th key={h} style={{ padding: "12px 16px", fontWeight: 700, borderBottom: "1px solid var(--color-border-soft)" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={5} style={{ padding: "48px 16px", textAlign: "center", color: "var(--color-text-muted)", fontSize: "0.9rem" }}>
                <div style={{ display: "flex", justifyContent: "center", gap: 16, marginBottom: 12, color: "var(--color-accent)" }}>
                  <ArrowDownLeft size={28} />
                  <ArrowUpRight size={28} />
                </div>
                No transactions yet. Fund your wallet to get started.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
