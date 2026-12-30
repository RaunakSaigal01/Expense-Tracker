import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import Expense from "./models/Expense.js";

dotenv.config();

const seedData = [
  // Income entries (from your Monthly Budget Tracker)
  { type: "Income", category: "Paycheck", amount: 60323.0, paymentMode: "Net Banking", description: "Monthly paycheck", date: "2026-05-27" },
  { type: "Income", category: "Side Hustle", amount: 121.57, paymentMode: "UPI", description: "Side hustle payout", date: "2026-05-27" },
  { type: "Income", category: "Other Income", amount: 5000.0, paymentMode: "Net Banking", description: "Other income", date: "2026-05-27" },

  // Sample Expenses / Savings / Debt
  { type: "Expense", category: "Rent", amount: 18000, paymentMode: "UPI", description: "Monthly room/apartment rent", date: "2026-06-01" },
  { type: "Expense", category: "Electricity", amount: 1850, paymentMode: "UPI", description: "May electricity bill", date: "2026-06-03" },
  { type: "Expense", category: "Internet", amount: 999, paymentMode: "UPI", description: "Monthly broadband plan", date: "2026-06-04" },
  { type: "Expense", category: "Water", amount: 450, paymentMode: "Cash", description: "Water utility & drinking cans", date: "2026-06-05" },
  { type: "Expense", category: "Groceries", amount: 3200, paymentMode: "UPI", description: "Weekly vegetables & pantry staples", date: "2026-06-06" },
  { type: "Expense", category: "Fuel", amount: 1800, paymentMode: "Credit Card", description: "Petrol refill", date: "2026-06-08" },
  { type: "Expense", category: "Dining Out", amount: 1450, paymentMode: "UPI", description: "Dinner with friends", date: "2026-06-10" },
  { type: "Expense", category: "Shopping", amount: 2600, paymentMode: "Debit Card", description: "Clothes & everyday essentials", date: "2026-06-12" },
  { type: "Expense", category: "Health/Medical", amount: 1100, paymentMode: "Cash", description: "Pharmacy & checkup", date: "2026-06-14" },
  { type: "Expense", category: "Home", amount: 1200, paymentMode: "UPI", description: "Household supplies & cleaning items", date: "2026-06-16" },
  { type: "Expense", category: "Groceries", amount: 2800, paymentMode: "UPI", description: "Mid-month groceries restock", date: "2026-06-18" },
  { type: "Expense", category: "Gifts", amount: 1500, paymentMode: "Credit Card", description: "Birthday gift", date: "2026-06-20" },
  { type: "Expense", category: "Dining Out", amount: 950, paymentMode: "UPI", description: "Weekend coffee & lunch", date: "2026-06-22" },
  { type: "Expense", category: "Pets", amount: 800, paymentMode: "Cash", description: "Pet food & supplies", date: "2026-06-24" },
  { type: "Expense", category: "Home Credit / Loans", amount: 8000, paymentMode: "Net Banking", description: "Monthly loan EMI", date: "2026-06-25" },
  { type: "Expense", category: "Emergency Fund", amount: 8000, paymentMode: "Net Banking", description: "Monthly emergency fund transfer", date: "2026-06-26" },
  { type: "Expense", category: "Piggy Bank", amount: 3000, paymentMode: "UPI", description: "Short-term savings transfer", date: "2026-06-26" },
];

async function runSeed() {
  try {
    await connectDB();
    await Expense.insertMany(seedData);
    console.log(`Inserted ${seedData.length} records successfully.`);
  } catch (err) {
    console.error("Seed error:", err.message);
  } finally {
    await mongoose.disconnect();
  }
}

runSeed();