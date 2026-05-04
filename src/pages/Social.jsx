import { RefreshCw } from "lucide-react";

const STRATEGIES = [
  { rank: 1, name: "XAUUSD 1", sub: "Created 8 months ago", gain30: "72.05%", gainAll: "74.04%", rr: "0.29", copiers: 42, fee: "30%", d: "M4 26 L14 18 L24 22 L34 10 L44 16 L54 8 L64 12" },
  { rank: 2, name: "GOLD MASTER", sub: "Created 14 months ago", gain30: "54.12%", gainAll: "61.00%", rr: "0.41", copiers: 128, fee: "25%", d: "M4 14 L14 20 L24 14 L34 18 L44 12 L54 16 L64 10" },
  { rank: 3, name: "EUR SCALPER", sub: "Created 3 months ago", gain30: "18.44%", gainAll: "21.02%", rr: "0.55", copiers: 19, fee: "20%", d: "M4 20 L14 16 L24 20 L34 14 L44 18 L54 12 L64 14" },
];

export default function Social() {
  return (
    <div>
      <section
        style={{
          borderRadius: 14,
          padding: "22px 22px 26px",
          marginBottom: 28,
          background: "var(--color-hero-tint)",
          border: "1px solid var(--color-border-soft)",
          display: "flex",
          flexWrap: "wrap",
          gap: 20,
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        <div style={{ maxWidth: 640 }}>
          <h1 style={{ margin: "0 0 10px", fontSize: "clamp(1.25rem, 3vw, 1.65rem)", fontWeight: 800, color: "var(--color-text)", lineHeight: 1.2 }}>
            Trade Smarter Together with <span style={{ color: "var(--color-accent)" }}>Social Trading</span>
          </h1>
          <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--color-text-muted)", lineHeight: 1.55 }}>
            Follow top performers, copy proven strategies, and keep full control of risk — built for transparent collaboration.
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <button type="button" className="btn-outline-on-surface" style={{ borderRadius: 10, padding: "10px 18px", fontWeight: 600, fontSize: "0.875rem", cursor: "pointer" }}>
            My Strategies
          </button>
          <button type="button" className="btn-outline-on-surface" style={{ borderRadius: 10, padding: "10px 18px", fontWeight: 600, fontSize: "0.875rem", cursor: "pointer" }}>
            My Copiers
          </button>
        </div>
      </section>

      <h2 style={{ margin: "0 0 14px", fontSize: "1.1rem", fontWeight: 800, color: "var(--color-text)" }}>Strategies</h2>

      <div className="table-scroll">
        <table style={{ width: "100%", minWidth: 960, borderCollapse: "collapse", fontSize: "0.78rem", background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: 12, overflow: "hidden" }}>
          <thead>
            <tr style={{ color: "var(--color-text-muted)", textAlign: "left", background: "var(--color-accent-ghost)" }}>
              {["Rank", "Strategy", "30 Days Gain", "All Time Gain", "RR", "Copiers", "Commission", "Action"].map((h) => (
                <th key={h} style={{ padding: "12px 10px", fontWeight: 700, whiteSpace: "nowrap" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {STRATEGIES.map((s) => (
              <tr key={s.rank} style={{ borderTop: "1px solid var(--color-border-soft)", color: "var(--color-text)" }}>
                <td style={{ padding: "12px 10px", fontWeight: 700 }}>#{s.rank}</td>
                <td style={{ padding: "12px 10px" }}>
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
                        fontWeight: 800,
                        fontSize: "0.7rem",
                        color: "var(--color-accent)",
                      }}
                    >
                      {s.name[0]}
                    </span>
                    <div>
                      <div style={{ fontWeight: 700 }}>{s.name}</div>
                      <div style={{ color: "var(--color-text-muted)", fontSize: "0.72rem", marginTop: 2 }}>{s.sub}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "12px 10px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <svg viewBox="0 0 64 24" width="72" height="28" preserveAspectRatio="none">
                      <path d={s.d} fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    <span style={{ fontWeight: 700, color: "var(--color-positive)" }}>{s.gain30}</span>
                  </div>
                </td>
                <td style={{ padding: "12px 10px", fontWeight: 700, color: "var(--color-positive)" }}>{s.gainAll}</td>
                <td style={{ padding: "12px 10px" }}>{s.rr}</td>
                <td style={{ padding: "12px 10px" }}>{s.copiers}</td>
                <td style={{ padding: "12px 10px" }}>{s.fee}</td>
                <td style={{ padding: "12px 10px" }}>
                  <button
                    type="button"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      border: "none",
                      borderRadius: 8,
                      padding: "8px 12px",
                      fontWeight: 600,
                      fontSize: "0.75rem",
                      cursor: "pointer",
                      background: "var(--color-accent)",
                      color: "var(--color-accent-contrast)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <RefreshCw size={14} />
                    Copy Trade
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
