import { useState } from "react";
import { Pencil, Shield } from "lucide-react";

export default function Profile() {
  const [marketing, setMarketing] = useState(true);

  return (
    <div>
      <section
        className="profile-header-grid"
        style={{ marginBottom: 28, paddingBottom: 24, borderBottom: "1px solid var(--color-border-soft)" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <div style={{ position: "relative" }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                background: "var(--color-info-bg)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "1.25rem",
                color: "var(--color-accent)",
              }}
            >
              RV
            </div>
            <button
              type="button"
              aria-label="Edit profile"
              style={{
                position: "absolute",
                right: -2,
                bottom: -2,
                width: 28,
                height: 28,
                borderRadius: "50%",
                border: "2px solid var(--color-surface)",
                background: "var(--color-accent)",
                color: "var(--color-accent-contrast)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                padding: 0,
              }}
            >
              <Pencil size={14} />
            </button>
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: "1.35rem", fontWeight: 800, color: "var(--color-text)", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              Ranjan Verma <span style={{ fontSize: "1.1rem" }} aria-hidden>🇮🇳</span>
            </h1>
            <div style={{ marginTop: 6, color: "var(--color-text-muted)", fontSize: "0.9rem" }}>+91 98765 43210</div>
          </div>
        </div>
        <div className="profile-stats-row" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, textAlign: "right" }}>
          {[
            { v: "0 USD", l: "DEPOSIT" },
            { v: "0 USD", l: "WITHDRAWAL" },
            { v: "0 USD", l: "NET DEPOSIT" },
          ].map((x) => (
            <div key={x.l}>
              <div style={{ fontWeight: 800, color: "var(--color-text)" }}>{x.v}</div>
              <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.06em", color: "var(--color-text-muted)", marginTop: 6 }}>{x.l}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: 28 }}>
        <h2 style={{ margin: "0 0 12px", fontSize: "0.95rem", fontWeight: 700, color: "var(--color-text)" }}>KYC Status:</h2>
        <div
          className="profile-kyc-row"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 14,
            padding: "14px 16px",
            borderRadius: 12,
            border: "1px solid var(--color-warn-border)",
            background: "var(--color-warn-bg)",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 12px",
              borderRadius: 999,
              background: "var(--color-surface)",
              fontWeight: 700,
              fontSize: "0.75rem",
              color: "var(--color-text)",
            }}
          >
            ⚠️ Not Submitted
          </span>
          <p style={{ margin: 0, flex: "1 1 220px", fontSize: "0.875rem", color: "var(--color-text-muted)", lineHeight: 1.5 }}>
            Your KYC verification is not yet completed. Please submit your documents to verify your account.
          </p>
          <button type="button" className="btn-outline-on-surface" style={{ borderRadius: 999, padding: "8px 16px", fontWeight: 600, fontSize: "0.8125rem", cursor: "pointer", marginLeft: "auto" }}>
            Verify →
          </button>
        </div>
      </section>

      <section style={{ marginBottom: 28 }}>
        <h2 style={{ margin: "0 0 14px", fontSize: "0.95rem", fontWeight: 700, color: "var(--color-text)" }}>Communication Preferences</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center" }}>
          <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: "0.9rem", color: "var(--color-text)", cursor: "pointer" }}>
            <input type="checkbox" defaultChecked style={{ accentColor: "var(--color-accent)", width: 18, height: 18 }} />
            Email
          </label>
          <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: "0.9rem", color: "var(--color-text)", cursor: "pointer" }}>
            <input type="checkbox" defaultChecked style={{ accentColor: "var(--color-accent)", width: 18, height: 18 }} />
            Phone
          </label>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginLeft: "auto" }}>
            <span style={{ fontSize: "0.9rem", color: "var(--color-text-muted)" }}>Allow Marketing</span>
            <button
              type="button"
              role="switch"
              aria-checked={marketing}
              onClick={() => setMarketing((m) => !m)}
              style={{
                width: 48,
                height: 26,
                borderRadius: 999,
                border: "none",
                padding: 3,
                cursor: "pointer",
                background: marketing ? "var(--color-accent)" : "var(--color-border)",
                position: "relative",
              }}
            >
              <span
                style={{
                  display: "block",
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  background: "var(--color-surface)",
                  transform: marketing ? "translateX(22px)" : "translateX(0)",
                  transition: "transform 0.18s ease",
                }}
              />
            </button>
          </div>
        </div>
      </section>

      <section style={{ marginBottom: 28 }}>
        <h2 style={{ margin: "0 0 14px", fontSize: "0.95rem", fontWeight: 700, color: "var(--color-text)" }}>Sign-in Method</h2>
        <div className="profile-signin-row" style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", padding: "14px 0", borderBottom: "1px solid var(--color-border-soft)" }}>
          <div style={{ flex: "1 1 200px", fontSize: "0.9rem", color: "var(--color-text)" }}>ranjan.verma@example.com</div>
          <button type="button" style={{ border: "1px solid var(--color-border)", background: "var(--color-surface)", borderRadius: 8, padding: "8px 14px", fontWeight: 600, fontSize: "0.8125rem", cursor: "pointer", color: "var(--color-text)" }}>
            Change Email
          </button>
        </div>
        <div className="profile-signin-row" style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", padding: "14px 0" }}>
          <div style={{ flex: "1 1 200px", fontSize: "0.9rem", color: "var(--color-text)", letterSpacing: 2 }}>••••••••</div>
          <button type="button" style={{ border: "1px solid var(--color-border)", background: "var(--color-surface)", borderRadius: 8, padding: "8px 14px", fontWeight: 600, fontSize: "0.8125rem", cursor: "pointer", color: "var(--color-text)" }}>
            Setup New Password
          </button>
        </div>
      </section>

      <section
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 16,
          padding: "18px 18px",
          borderRadius: 12,
          border: "1px solid var(--color-border)",
          background: "var(--color-info-bg)",
        }}
      >
        <Shield size={28} color="var(--color-accent)" style={{ flexShrink: 0 }} />
        <div style={{ flex: "1 1 240px" }}>
          <div style={{ fontWeight: 800, color: "var(--color-text)", marginBottom: 4 }}>Secure Your Account</div>
          <div style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", lineHeight: 1.5 }}>Enable two-factor authentication to add an extra layer of security to logins and withdrawals.</div>
        </div>
        <button
          type="button"
          style={{
            border: "none",
            borderRadius: 10,
            padding: "10px 20px",
            fontWeight: 700,
            fontSize: "0.875rem",
            cursor: "pointer",
            background: "var(--color-accent)",
            color: "var(--color-accent-contrast)",
            marginLeft: "auto",
          }}
        >
          Enable
        </button>
      </section>
    </div>
  );
}
