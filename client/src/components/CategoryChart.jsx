import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function CategoryChart({ data }) {
  if (!data.length) {
    return (
      <p style={{ color: "#64748b", marginBottom: "24px" }}>
        No expenses recorded for this month yet.
      </p>
    );
  }

  return (
    <div style={{ width: "100%", height: 280, marginBottom: "24px" }}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="category" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip formatter={(value) => `₹${Number(value).toLocaleString("en-IN")}`} />
          <Bar dataKey="total" fill="#0f766e" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}