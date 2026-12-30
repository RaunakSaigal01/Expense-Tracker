export default function SummaryCards({ income, spent, balance }) {
  const cards = [
    { label: "Total Income", value: income, bg: "#f0fdfa", color: "#0f766e" },
    { label: "Total Expenses", value: spent, bg: "#fff1f2", color: "#be123c" },
    { label: "Net Balance", value: balance, bg: "#f8fafc", color: "#1e293b" },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "16px",
        marginBottom: "24px",
      }}
    >
      {cards.map((card) => (
        <div
          key={card.label}
          style={{
            padding: "16px 20px",
            background: card.bg,
            borderRadius: "10px",
            border: "1px solid #e2e8f0",
          }}
        >
          <small style={{ color: "#475569", fontWeight: 600 }}>{card.label}</small>
          <h2 style={{ margin: "6px 0 0", color: card.color }}>
            ₹{card.value.toLocaleString("en-IN")}
          </h2>
        </div>
      ))}
    </div>
  );
}