import { useState, useEffect } from "react";

const STORAGE_KEY = "daily_expenses_v1";

export function useExpenses() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (entry) => {
    setExpenses((prev) => [{ ...entry, id: crypto.randomUUID() }, ...prev]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  const exportCSV = () => {
    const headers = ["Date", "Type", "Category", "Description", "Payment Mode", "Amount"];
    const rows = expenses.map((e) => [
      e.date, e.type, e.category, `"${(e.description || "").replace(/"/g, '""')}"`, e.paymentMode, e.amount
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `expenses-${new Date().toISOString().slice(0, 7)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return { expenses, addExpense, deleteExpense, exportCSV };
}