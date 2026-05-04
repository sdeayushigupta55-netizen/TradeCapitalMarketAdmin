import { PALETTE } from "../theme/palette";

export default function Card({ title, children }) {
  return (
    <div
      style={{
        background: "#fff",
        padding: 20,
        borderRadius: 12,
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        borderTop: `4px solid ${PALETTE.gold1}`,
      }}
    >
      <h4 style={{ color: PALETTE.forest }}>{title}</h4>
      {children}
    </div>
  );
}