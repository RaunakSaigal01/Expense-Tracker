import { Trash2 } from "lucide-react";

export default function TransactionList({ expenses, onDelete }) {
  if (!expenses.length) {
    return <p style={{ color: "#64748b" }}>No transactions for this month.</p>;
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table width="100%" cellPadding="10" style={{ borderCollapse: "collapse", textAlign: "left" }}>
        <thead>
          <tr style={{ background: "#1e293b", color: "#fff" }}>
            <th>Date</th>
            <th>Type</th>
            <th>Category</th>
            <th>Description</th>
            <th>Mode</th>
            <th>Amount</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((e) => (
            <tr key={e._id} style={{ borderBottom: "1px solid #e2e8f0" }}>
              <td>{new Date(e.date).toLocaleDateString("en-IN")}</td>
              <td>{e.type}</td>
              <td>{e.category}</td>
              <td>{e.description || "-"}</td>
              <td>{e.paymentMode}</td>
              <td style={{ color: e.type === "Income" ? "#0f766e" : "#be123c", fontWeight: 600 }}>
                {e.type === "Income" ? "+" : "-"}₹{e.amount.toLocaleString("en-IN")}
              </td>
              <td>
                <button
                  onClick={() => onDelete(e._id)}
                  title="Delete entry"
                  style={{
                    cursor: "pointer",
                    background: "transparent",
                    border: "1px solid #fca5a5",
                    color: "#be123c",
                    borderRadius: "6px",
                    padding: "4px 8px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <Trash2 size={14} /> Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}