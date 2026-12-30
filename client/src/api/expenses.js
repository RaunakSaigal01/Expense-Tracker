const BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/expenses";

export async function fetchExpenses(month) {
  const url = month ? `${BASE_URL}?month=${month}` : BASE_URL;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch expenses");
  return res.json();
}

export async function fetchSummary(month) {
  const url = month ? `${BASE_URL}/summary?month=${month}` : `${BASE_URL}/summary`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch summary");
  return res.json();
}

export async function createExpense(data) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to add expense");
  return res.json();
}

export async function removeExpense(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete expense");
  return res.json();
}