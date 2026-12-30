import express from "express";
import Expense from "../models/Expense.js";

const router = express.Router();

function getMonthRange(monthStr) {
  if (!monthStr) return null;
  const [year, month] = monthStr.split("-").map(Number);
  if (!year || !month) return null;
  return {
    $gte: new Date(year, month - 1, 1),
    $lt: new Date(year, month, 1),
  };
}

// GET /api/expenses?month=2026-12
router.get("/", async (req, res) => {
  try {
    const filter = {};
    const range = getMonthRange(req.query.month);
    if (range) filter.date = range;

    const expenses = await Expense.find(filter).sort({ date: -1, createdAt: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/expenses
router.post("/", async (req, res) => {
  try {
    const created = await Expense.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/expenses/:id
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Expense.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Expense not found" });
    res.json({ message: "Deleted", id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/expenses/summary?month=2026-12
router.get("/summary", async (req, res) => {
  try {
    const match = { type: "Expense" };
    const range = getMonthRange(req.query.month);
    if (range) match.date = range;

    const byCategory = await Expense.aggregate([
      { $match: match },
      { $group: { _id: "$category", total: { $sum: "$amount" } } },
      { $sort: { total: -1 } },
    ]);

    res.json(byCategory.map((item) => ({ category: item._id, total: item.total })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;