import { useState } from "react";

const CATEGORIES = [
  "Rent",
  "Electricity",
  "Internet",
  "Water",
  "Groceries",
  "Fuel",
  "Dining Out",
  "Shopping",
  "Health/Medical",
  "Home",
  "Gifts",
  "Pets",
  "Home Credit / Loans",
  "Emergency Fund",
  "Piggy Bank",
  "Paycheck",
  "Side Hustle",
  "Other Income",
];

const PAYMENT_MODES = ["UPI", "Debit Card", "Credit Card", "Cash", "Net Banking"];

export default function ExpenseForm({ onAdd }) {
  const [form, setForm] = useState({
    type: "Expense",
    category: CATEGORIES[0],
    amount: "",
    paymentMode: "UPI",
    description: "",
    date: new Date().toISOString().slice(0, 10),
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.amount || Number(form.amount) <= 0) return;
    await onAdd({ ...form, amount: Number(form.amount) });
    setForm((prev) => ({ ...prev, amount: "", description: "" }));
  };

  const fieldStyle = {
    padding: "8px 10px",
    borderRadius: "6px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "grid",
        gap: "10px",
        gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
        marginBottom: "24px",
      }}
    >
      <select
        style={fieldStyle}
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
      >
        <option value="Expense">Expense</option>
        <option value="Income">Income</option>
      </select>

      <select
        style={fieldStyle}
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      >
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <input
        style={fieldStyle}
        type="number"
        placeholder="Amount (₹)"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
        required
        min="0.01"
        step="0.01"
      />

      <select
        style={fieldStyle}
        value={form.paymentMode}
        onChange={(e) => setForm({ ...form, paymentMode: e.target.value })}
      >
        {PAYMENT_MODES.map((m) => (
          <option key={m} value={m}>{m}</option>
        ))}
      </select>

      <input
        style={fieldStyle}
        type="text"
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <input
        style={fieldStyle}
        type="date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
        required
      />

      <button
        type="submit"
        style={{
          cursor: "pointer",
          background: "#0f766e",
          color: "#fff",
          border: "none",
          padding: "8px 14px",
          borderRadius: "6px",
          fontWeight: 600,
        }}
      >
        + Add Entry
      </button>
    </form>
  );
}