import { useEffect, useState, useMemo, useCallback } from "react";
import SummaryCards from "./components/SummaryCards";
import ExpenseForm from "./components/ExpenseForm";
import CategoryChart from "./components/CategoryChart";
import TransactionList from "./components/TransactionList";
import {
  fetchExpenses,
  fetchSummary,
  createExpense,
  removeExpense,
} from "./api/expenses";

export default function App() {
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState([]);
  const [error, setError] = useState("");

  const loadData = useCallback(async (selectedMonth) => {
    try {
      setError("");
      const [txData, sumData] = await Promise.all([
        fetchExpenses(selectedMonth),
        fetchSummary(selectedMonth),
      ]);
      setExpenses(txData);
      setSummary(sumData);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    loadData(month);
  }, [month, loadData]);

  const handleAdd = async (entry) => {
    try {
      await createExpense(entry);
      await loadData(month);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await removeExpense(id);
      await loadData(month);
    } catch (err) {
      setError(err.message);
    }
  };

  const totals = useMemo(() => {
    const income = expenses
      .filter((e) => e.type === "Income")
      .reduce((sum, e) => sum + e.amount, 0);
    const spent = expenses
      .filter((e) => e.type === "Expense")
      .reduce((sum, e) => sum + e.amount, 0);
    return { income, spent, balance: income - spent };
  }, [expenses]);

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "24px", fontFamily: "system-ui, sans-serif" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h1 style={{ margin: 0, color: "#1e293b" }}>Daily Expense Tracker</h1>
        <input
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          style={{ padding: "6px 10px", borderRadius: "6px", border: "1px solid #cbd5e1" }}
        />
      </header>

      {error && (
        <div style={{ background: "#fee2e2", color: "#991b1b", padding: "10px 14px", borderRadius: "6px", marginBottom: "16px" }}>
          {error}
        </div>
      )}

      <SummaryCards income={totals.income} spent={totals.spent} balance={totals.balance} />
      <ExpenseForm onAdd={handleAdd} />
      <CategoryChart data={summary} />
      <TransactionList expenses={expenses} onDelete={handleDelete} />
    </div>
  );
}