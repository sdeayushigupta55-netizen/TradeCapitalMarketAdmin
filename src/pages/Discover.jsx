import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PICKS = [
  { sym: "XAUUSD", name: "Gold vs US Dollar", pct: -0.65, up: false, d: "M4 28 L12 22 L20 26 L28 14 L36 18 L44 10 L52 16 L60 8" },
  { sym: "EURUSD", name: "Euro vs US Dollar", pct: 0.31, up: true, d: "M4 20 L12 24 L20 18 L28 22 L36 12 L44 16 L52 10 L60 14" },
  { sym: "GBPUSD", name: "Pound vs US Dollar", pct: 0.28, up: true, d: "M4 24 L12 18 L20 22 L28 16 L36 20 L44 12 L52 18 L60 10" },
  { sym: "NZDUSD", name: "NZ Dollar vs US Dollar", pct: 0.0, up: true, d: "M4 18 L12 18 L20 18 L28 18 L36 18 L44 18 L52 18 L60 18" },
];

const FOREX_TOPS = [
  { sym: "CHFNOK", pct: "+0.67%" },
  { sym: "SEKJPY", pct: "+0.59%" },
  { sym: "NOKJPY", pct: "+0.59%" },
  { sym: "GBPNOK", pct: "+0.41%" },
  { sym: "GBPZAR", pct: "+0.37%" },
];

const FOREX_FLOPS = [
  { sym: "USDHUF", pct: "-0.63%" },
  { sym: "USDCZK", pct: "-0.40%" },
  { sym: "NZDCHF", pct: "-0.37%" },
  { sym: "USDDKK", pct: "-0.30%" },
  { sym: "EURHUF", pct: "-0.29%" },
];

const METALS_TOPS = [
  { sym: "XAGUSD", name: "Silver vs US-Dollar", pct: "+0.36%" },
  { sym: "XAGEUR", name: "Silver vs Euro", pct: "+0.14%" },
  { sym: "XAUUSD", name: "Gold vs US Dollar", pct: "-0.71%" },
  { sym: "XAUUSD.r", name: "Gold vs US Dollar", pct: "-0.71%" },
  { sym: "XAUEUR", name: "Gold vs Euro", pct: "-0.92%" },
];

const METALS_FLOPS = [
  { sym: "XAUEUR", name: "Gold vs Euro", pct: "-0.92%" },
  { sym: "XAUUSD", name: "Gold vs US Dollar", pct: "-0.71%" },
  { sym: "XAUUSD.r", name: "Gold vs US Dollar", pct: "-0.71%" },
  { sym: "XAGEUR", name: "Silver vs Euro", pct: "+0.14%" },
  { sym: "XAGUSD", name: "Silver vs US-Dollar", pct: "+0.36%" },
];

function pctColor(pct) {
  const s = String(pct).trim();
  if (s.startsWith("-")) return "var(--color-negative)";
  if (s.startsWith("+")) {
    const n = parseFloat(s);
    if (n > 0) return "var(--color-positive)";
  }
  return "var(--color-text-muted)";
}

export default function Discover() {
  const scroller = useRef(null);
  const [tab, setTab] = useState("forex");

  const scrollBy = (dir) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * 280, behavior: "smooth" });
  };

  const tops = tab === "metals" ? METALS_TOPS : FOREX_TOPS;
  const flops = tab === "metals" ? METALS_FLOPS : FOREX_FLOPS;
  const marketTag = tab === "metals" ? "Metals" : "Forex";

  return (
    <div>
      <p style={{ margin: "0 0 6px", fontSize: "0.875rem", color: "var(--color-text-muted)" }}>
        Trending markets handpicked for you
      </p>
      <h1 style={{ margin: "0 0 20px", fontSize: "clamp(1.35rem, 3vw, 1.75rem)", fontWeight: 800, color: "var(--color-text)" }}>
        Top Picks
      </h1>

      <div style={{ position: "relative", marginBottom: 36 }}>
        <button
          type="button"
          className="discover-carousel-btn discover-carousel-btn-left"
          aria-label="Scroll left"
          onClick={() => scrollBy(-1)}
        >
          <ChevronLeft size={20} />
        </button>
        <div ref={scroller} className="discover-carousel">
          {PICKS.map((p) => (
            <article
              key={p.sym}
              className="discover-card"
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: 12,
                padding: 16,
                minWidth: 220,
                flex: "0 0 auto",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <span
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: "var(--color-info-bg)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    color: "var(--color-accent)",
                  }}
                >
                  {p.sym[0]}
                </span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "var(--color-text)" }}>{p.sym}</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>{p.name}</div>
                </div>
              </div>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: "1rem",
                  color:
                    p.pct < 0 ? "var(--color-negative)" : p.pct > 0 ? "var(--color-positive)" : "var(--color-text-muted)",
                }}
              >
                {p.pct > 0 ? "+" : ""}
                {p.pct.toFixed(2)}%
              </div>
              <svg viewBox="0 0 64 32" width="100%" height="40" preserveAspectRatio="none" style={{ marginTop: 8 }}>
                <path d={p.d} fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </article>
          ))}
        </div>
        <button
          type="button"
          className="discover-carousel-btn discover-carousel-btn-right"
          aria-label="Scroll right"
          onClick={() => scrollBy(1)}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <h2 style={{ margin: 0, fontSize: "1.15rem", fontWeight: 800, color: "var(--color-text)" }}>Daily Movers</h2>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            type="button"
            onClick={() => setTab("forex")}
            style={{
              border: "none",
              borderRadius: 999,
              padding: "8px 18px",
              fontWeight: 600,
              fontSize: "0.8125rem",
              cursor: "pointer",
              background: tab === "forex" ? "var(--color-accent)" : "var(--color-accent-ghost)",
              color: tab === "forex" ? "var(--color-accent-contrast)" : "var(--color-text)",
            }}
          >
            Forex
          </button>
          <button
            type="button"
            onClick={() => setTab("metals")}
            style={{
              border: "none",
              borderRadius: 999,
              padding: "8px 18px",
              fontWeight: 600,
              fontSize: "0.8125rem",
              cursor: "pointer",
              background: tab === "metals" ? "var(--color-accent)" : "var(--color-accent-ghost)",
              color: tab === "metals" ? "var(--color-accent-contrast)" : "var(--color-text)",
            }}
          >
            Metals
          </button>
        </div>
      </div>

      <div className="discover-movers-grid">
        <MoverColumn title="Tops" rows={tops} marketTag={marketTag} />
        <MoverColumn title="Flops" rows={flops} marketTag={marketTag} />
      </div>
    </div>
  );
}

function MoverColumn({ title, rows, marketTag }) {
  return (
    <section style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: 12, padding: "14px 0" }}>
      <h3
        style={{
          margin: "0 16px 12px",
          fontSize: "0.8rem",
          fontWeight: 700,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: "var(--color-text-muted)",
        }}
      >
        {title}
      </h3>
      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {rows.map((row, idx) => {
          const letter = row.sym.replace(/[^A-Za-z]/g, "").charAt(0) || "X";
          const tag = row.tag ?? marketTag;
          return (
            <li
              key={`${title}-${row.sym}-${idx}`}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "12px 16px",
                borderTop: "1px solid var(--color-border-soft)",
                fontSize: "0.875rem",
                color: "var(--color-text)",
              }}
            >
              <span style={{ display: "flex", alignItems: "flex-start", gap: 10, minWidth: 0 }}>
                <span
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: "var(--color-accent-ghost)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    color: "var(--color-accent)",
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                >
                  {letter}
                </span>
                <span style={{ minWidth: 0 }}>
                  <span style={{ fontWeight: 700 }}>{row.sym}</span>
                  <span
                    style={{
                      marginLeft: 8,
                      fontSize: "0.65rem",
                      padding: "2px 6px",
                      borderRadius: 4,
                      background: "var(--color-accent-ghost)",
                      color: "var(--color-text-muted)",
                      verticalAlign: "middle",
                      fontWeight: 600,
                    }}
                  >
                    {tag}
                  </span>
                  {row.name ? (
                    <div style={{ marginTop: 4, fontSize: "0.78rem", color: "var(--color-text-muted)", lineHeight: 1.35 }}>{row.name}</div>
                  ) : null}
                </span>
              </span>
              <span style={{ fontWeight: 700, color: pctColor(row.pct), flexShrink: 0 }}>{row.pct}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
