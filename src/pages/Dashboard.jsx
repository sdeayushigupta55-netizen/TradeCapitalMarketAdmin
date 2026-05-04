import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  Download,
  FolderOpen,
  SquarePlus,
  Wallet,
} from "lucide-react";
import OpenAccountModal from "../components/OpenAccountModal";

export default function Dashboard() {
  const navigate = useNavigate();
  const [accountTab, setAccountTab] = useState("real");
  const [openAccountOpen, setOpenAccountOpen] = useState(false);

  return (
    <div className="dashboard-page">
      <section
        className="dashboard-alert"
        style={{
          background: "var(--color-warn-bg)",
          border: "1px solid var(--color-warn-border)",
          borderRadius: 10,
          padding: "14px 18px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "12px 16px",
          marginBottom: 28,
          fontSize: "0.9375rem",
          color: "var(--color-text-muted)",
        }}
      >
        <span>Verify your account to unlock additional features.</span>
        <button
          type="button"
          className="btn-outline-on-surface"
          style={{
            borderRadius: 999,
            padding: "6px 16px",
            fontWeight: 600,
            fontSize: "0.8125rem",
            cursor: "pointer",
          }}
        >
          Verify →
        </button>
      </section>

      <section className="dashboard-welcome-grid" style={{ marginBottom: 28 }}>
        <div>
          <h1
            style={{
              margin: "0 0 12px",
              fontSize: "clamp(1.5rem, 4vw, 2rem)",
              fontWeight: 600,
              color: "var(--color-text)",
              lineHeight: 1.2,
            }}
          >
            Welcome <span style={{ fontWeight: 800 }}>Ranjan Verma</span>
          </h1>
          <p
            style={{
              margin: 0,
              maxWidth: 520,
              fontSize: "0.9375rem",
              lineHeight: 1.55,
              color: "var(--color-text-muted)",
            }}
          >
            Manage your trading accounts, explore instruments, and move funds — all in one place
            built for clarity and speed.
          </p>
        </div>

        <div
          className="dashboard-summary-card"
          style={{
            border: "1px solid var(--color-border)",
            borderRadius: 12,
            padding: "20px 22px",
            background: "var(--color-surface)",
            boxShadow: "0 1px 0 var(--color-border-soft)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
              marginBottom: 20,
            }}
          >
            <SummaryLine
              icon={<Wallet size={22} color="var(--color-accent)" strokeWidth={2} />}
              text="0 USD IN WALLET"
            />
            <SummaryLine
              icon={<Building2 size={22} color="var(--color-accent)" strokeWidth={2} />}
              text="0 USD IN ACCOUNTS"
            />
          </div>
          <div className="dashboard-action-btns" style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <button
              type="button"
              onClick={() => navigate("/funds")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                border: "none",
                borderRadius: 10,
                padding: "12px 20px",
                fontWeight: 600,
                fontSize: "0.875rem",
                cursor: "pointer",
                background: "var(--color-accent)",
                color: "var(--color-accent-contrast)",
              }}
            >
              <Download size={18} strokeWidth={2} />
              Deposit
            </button>
            <button
              type="button"
              className="btn-outline-on-surface"
              onClick={() => setOpenAccountOpen(true)}
              style={{
                borderRadius: 10,
                padding: "10px 18px",
                fontWeight: 600,
                fontSize: "0.875rem",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <SquarePlus size={18} strokeWidth={2} />
              Open Account
            </button>
          </div>
        </div>
      </section>

      <section className="dashboard-panels-grid">
        <div
          style={{
            border: "1px solid var(--color-border)",
            borderRadius: 12,
            background: "var(--color-surface)",
            minHeight: 320,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          <div style={{ padding: "16px 18px 0", display: "flex", gap: 10, flexWrap: "wrap" }}>
            <TabPill label="Real Accounts" selected={accountTab === "real"} onClick={() => setAccountTab("real")} />
            <TabPill label="Demo Accounts" selected={accountTab === "demo"} onClick={() => setAccountTab("demo")} />
          </div>
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "40px 24px",
              color: "var(--color-text-muted)",
            }}
          >
            <FolderOpen size={48} strokeWidth={1.25} color="var(--color-border)" style={{ marginBottom: 12 }} />
            <span style={{ fontSize: "0.9375rem" }}>No data.</span>
          </div>
          <div
            style={{
              borderTop: "1px solid var(--color-border-soft)",
              padding: "12px 18px",
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              gap: 8,
            }}
          >
            <PagerIconBtn label="Previous page">
              <ChevronLeft size={20} color="var(--color-text)" />
            </PagerIconBtn>
            <span style={{ fontWeight: 600, fontSize: "0.875rem", minWidth: 24, textAlign: "center" }}>1</span>
            <PagerIconBtn label="Next page">
              <ChevronRight size={20} color="var(--color-text)" />
            </PagerIconBtn>
          </div>
        </div>

        <div
          style={{
            border: "1px solid var(--color-border)",
            borderRadius: 12,
            background: "var(--color-surface)",
            minHeight: 320,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <h2
            style={{
              margin: 0,
              padding: "18px 20px 0",
              fontSize: "1.05rem",
              fontWeight: 700,
              color: "var(--color-text)",
            }}
          >
            Instruments Traded
          </h2>
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 40,
              color: "var(--color-text-muted)",
              fontSize: "0.9375rem",
            }}
          >
            No Data.
          </div>
        </div>
      </section>

      <OpenAccountModal open={openAccountOpen} onClose={() => setOpenAccountOpen(false)} />
    </div>
  );
}

function SummaryLine({ icon, text }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      {icon}
      <span style={{ fontWeight: 700, fontSize: "0.9rem", letterSpacing: "0.02em", color: "var(--color-text)" }}>{text}</span>
    </div>
  );
}

function TabPill({ label, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        border: "none",
        borderRadius: 999,
        padding: "8px 18px",
        fontWeight: 600,
        fontSize: "0.8125rem",
        cursor: "pointer",
        background: selected ? "var(--color-accent)" : "var(--color-accent-ghost)",
        color: selected ? "var(--color-accent-contrast)" : "var(--color-text)",
      }}
    >
      {label}
    </button>
  );
}

function PagerIconBtn({ children, label }) {
  return (
    <button
      type="button"
      aria-label={label}
      style={{
        border: "1px solid var(--color-border)",
        background: "var(--color-surface)",
        borderRadius: 8,
        width: 36,
        height: 36,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        padding: 0,
      }}
    >
      {children}
    </button>
  );
}
