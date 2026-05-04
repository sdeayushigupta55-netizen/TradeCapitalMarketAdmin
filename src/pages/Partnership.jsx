import { useState } from "react";
import { ChevronRight, Copy } from "lucide-react";

const REF_URL = "https://trade.example.com/ref/ranjan-verma";

export default function Partnership() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    void navigator.clipboard?.writeText(REF_URL);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <h1 style={{ margin: "0 0 12px", fontSize: "clamp(1.35rem, 3vw, 1.85rem)", fontWeight: 800, color: "var(--color-text)", lineHeight: 1.25 }}>
        Earn Unlimited Commissions with <span style={{ color: "var(--color-accent)" }}>Every Trade</span>
      </h1>
      <p style={{ margin: "0 0 18px", color: "var(--color-text-muted)", fontSize: "0.9rem" }}>Share this link to start earning commissions</p>

      <div className="partnership-hero-grid" style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "12px 14px",
              borderRadius: 10,
              border: "1px solid var(--color-border)",
              background: "var(--color-info-bg)",
            }}
          >
            <input
              readOnly
              value={REF_URL}
              style={{
                flex: 1,
                border: "none",
                background: "transparent",
                fontSize: "0.85rem",
                color: "var(--color-text)",
                minWidth: 0,
              }}
            />
            <button type="button" onClick={copy} aria-label="Copy link" style={{ border: "none", background: "transparent", cursor: "pointer", color: "var(--color-accent)", padding: 4 }}>
              <Copy size={20} />
            </button>
          </div>
          {copied && <span style={{ fontSize: "0.8rem", color: "var(--color-positive)" }}>Copied to clipboard</span>}
          <button type="button" style={{ alignSelf: "flex-start", border: "none", background: "none", color: "var(--color-accent)", fontWeight: 600, cursor: "pointer", padding: 0 }}>
            Create more →
          </button>
        </div>

        <div className="partnership-stats" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
          {[
            { v: "0 USD", l: "EARNINGS" },
            { v: "0", l: "VOLUME" },
            { v: "0", l: "LOTS" },
            { v: "1", l: "REFERRALS" },
          ].map((s) => (
            <div key={s.l} style={{ textAlign: "center", padding: "8px 4px" }}>
              <div style={{ fontWeight: 800, fontSize: "1.25rem", color: "var(--color-text)" }}>{s.v}</div>
              <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.06em", color: "var(--color-text-muted)", marginTop: 6 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="dashboard-panels-grid" style={{ marginBottom: 28 }}>
        <Panel title="Earning History" empty />
        <Panel title="Trading Instruments" empty />
      </div>

      <section style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: 12, padding: "16px 0 0", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 18px 14px", flexWrap: "wrap", gap: 10 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "1.05rem", fontWeight: 800, color: "var(--color-text)" }}>Referrals</h2>
            <div style={{ marginTop: 8, fontSize: "0.85rem", fontWeight: 600, color: "var(--color-accent)", borderBottom: "2px solid var(--color-accent)", display: "inline-block", paddingBottom: 4 }}>
              My Referrals
            </div>
          </div>
          <button type="button" style={{ border: "none", background: "none", color: "var(--color-accent)", fontWeight: 600, cursor: "pointer" }}>
            Show Filter
          </button>
        </div>
        <div className="table-scroll">
          <table style={{ width: "100%", minWidth: 640, borderCollapse: "collapse", fontSize: "0.8125rem" }}>
            <thead>
              <tr style={{ color: "var(--color-text-muted)", textAlign: "left" }}>
                {["Name", "Contact", "Lots", "Volume (Mil. USD)", "Profit", "Action"].map((h) => (
                  <th key={h} style={{ padding: "10px 14px", fontWeight: 600, borderBottom: "1px solid var(--color-border-soft)" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr style={{ color: "var(--color-text)", borderBottom: "1px solid var(--color-border-soft)" }}>
                <td style={{ padding: "14px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        background: "var(--color-accent-soft)",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                        fontSize: "0.75rem",
                        color: "var(--color-accent)",
                      }}
                    >
                      VP
                    </span>
                    <div>
                      <div style={{ fontWeight: 700 }}>Vishwanath Panday</div>
                      <span style={{ fontSize: "0.65rem", padding: "2px 6px", borderRadius: 4, background: "var(--color-accent-ghost)", color: "var(--color-text-muted)" }}>Client</span>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "14px", color: "var(--color-text-muted)", lineHeight: 1.45 }}>
                  vishwa@example.com
                  <br />
                  +91 90000 00000
                </td>
                <td style={{ padding: "14px" }}>0</td>
                <td style={{ padding: "14px" }}>0</td>
                <td style={{ padding: "14px" }}>0</td>
                <td style={{ padding: "14px" }}>
                  <button type="button" aria-label="Open" style={{ width: 36, height: 36, borderRadius: 8, border: "1px solid var(--color-border)", background: "var(--color-surface)", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                    <ChevronRight size={18} />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function Panel({ title, empty }) {
  return (
    <div style={{ border: "1px solid var(--color-border)", borderRadius: 12, background: "var(--color-surface)", minHeight: 200, display: "flex", flexDirection: "column" }}>
      <h3 style={{ margin: 0, padding: "16px 18px", fontSize: "1rem", fontWeight: 800, color: "var(--color-text)", borderBottom: "1px solid var(--color-border-soft)" }}>{title}</h3>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-text-muted)", fontSize: "0.9rem" }}>{empty ? "No Data" : null}</div>
    </div>
  );
}
