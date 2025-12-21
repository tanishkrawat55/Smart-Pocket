import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

const categoryOptions = [
  { name: "Food", color: "#F59E0B", icon: "🍔" },
  { name: "Transport", color: "#10B981", icon: "🚗" },
  { name: "Entertainment", color: "#EC4899", icon: "🎬" },
  { name: "Shopping", color: "#8B5CF6", icon: "🛍️" },
  { name: "Bills", color: "#F87171", icon: "💡" },
  { name: "General", color: "#FBBF24", icon: "💰" },
];

export default function TrackExpenses() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [budgets, setBudgets] = useState(() => {
    const saved = localStorage.getItem("budgets");
    return saved ? JSON.parse(saved) : {};
  });

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("General");
  const [currency, setCurrency] = useState(localStorage.getItem("currency") || "INR");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [sortBy, setSortBy] = useState("date");

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = () => {
    if (!amount) return;
    const newExpense = {
      id: Date.now(),
      description,
      amount: parseFloat(amount),
      category,
      date,
    };
    setExpenses((prev) => [...prev, newExpense]);
    setDescription("");
    setAmount("");
  };

  const deleteExpense = (id) => setExpenses((prev) => prev.filter((e) => e.id !== id));

  const editExpense = (id) => {
    const e = expenses.find((ex) => ex.id === id);
    if (e) {
      setCategory(e.category);
      setAmount(e.amount);
      setDescription(e.description);
      setDate(e.date);
      deleteExpense(id);
    }
  };

  const sortedExpenses = [...expenses].sort((a, b) => {
    if (sortBy === "date") return new Date(b.date) - new Date(a.date);
    if (sortBy === "category") return a.category.localeCompare(b.category);
    return 0;
  });

  const totalSpentByCategory = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  const dailyTotal = expenses
    .filter((e) => e.date === date)
    .reduce((acc, curr) => acc + curr.amount, 0);

  // 🎨 Floating background icons (two dense sets)
  const floatingIcons = [
    // Set 1
    { emoji: "🍔", top: "10%", left: "15%" },
    { emoji: "🚌", top: "20%", left: "70%" },
    { emoji: "🎮", top: "40%", left: "10%" },
    { emoji: "🛍️", top: "65%", left: "75%" },
    { emoji: "💡", top: "80%", left: "20%" },
    { emoji: "💸", top: "30%", left: "50%" },
    { emoji: "📅", top: "85%", left: "60%" },
    { emoji: "🍕", top: "55%", left: "30%" },
    { emoji: "🚗", top: "15%", left: "85%" },
    { emoji: "🎉", top: "75%", left: "40%" },
    { emoji: "🏠", top: "35%", left: "80%" },
    { emoji: "🧾", top: "50%", left: "15%" },
    { emoji: "📊", top: "25%", left: "55%" },
    { emoji: "💰", top: "70%", left: "10%" },
    { emoji: "🧠", top: "90%", left: "45%" },
    { emoji: "🛒", top: "60%", left: "85%" },
    { emoji: "📆", top: "5%", left: "40%" },
    { emoji: "☕", top: "45%", left: "65%" },

    // Set 2 (extra for density)
    { emoji: "🍔", top: "15%", left: "30%" },
    { emoji: "🚌", top: "35%", left: "85%" },
    { emoji: "🎮", top: "25%", left: "20%" },
    { emoji: "🛍️", top: "75%", left: "15%" },
    { emoji: "💡", top: "90%", left: "70%" },
    { emoji: "💸", top: "45%", left: "40%" },
    { emoji: "📅", top: "5%", left: "80%" },
    { emoji: "🍕", top: "65%", left: "50%" },
    { emoji: "🚗", top: "25%", left: "60%" },
    { emoji: "🎉", top: "85%", left: "25%" },
    { emoji: "🏠", top: "10%", left: "55%" },
    { emoji: "🧾", top: "50%", left: "70%" },
    { emoji: "📊", top: "40%", left: "90%" },
    { emoji: "💰", top: "60%", left: "35%" },
    { emoji: "🧠", top: "95%", left: "15%" },
    { emoji: "🛒", top: "80%", left: "55%" },
    { emoji: "📆", top: "30%", left: "45%" },
    { emoji: "☕", top: "65%", left: "25%" },
  ];

  return (
    <div className="bg-black min-h-screen text-white flex flex-col relative overflow-hidden">
      <Navbar />

     {/* Floating Falling Emojis */}
{[...floatingIcons, ...floatingIcons].map((icon, i) => (
  <div
    key={i}
    className="absolute text-2xl opacity-30 select-none animate-fall"
    style={{
      top: `-${Math.random() * 100}px`, // start above screen
      left: icon.left,
      animationDuration: `${6 + Math.random() * 6}s`,
      animationDelay: `${Math.random() * 25}s`,
    }}
  >
    {icon.emoji}
  </div>
))}

<style>
{`
@keyframes fall {
  0% {
    transform: translateY(-10vh) rotate(0deg);
    opacity: 0.2;
  }
  50% {
    opacity: 0.4;
  }
  100% {
    transform: translateY(110vh) rotate(360deg);
    opacity: 0;
  }
}
.animate-fall {
  position: absolute;
  animation-name: fall;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}
`}
</style>


      <div className="flex-grow flex items-center justify-center px-4 py-8 relative z-10">
        <div className="bg-gray-900/90 p-8 rounded-3xl shadow-2xl w-full max-w-4xl border border-gray-700">
          <h1 className="text-3xl font-bold mb-6 text-amber-400 text-center">
            💸 Track Your Expenses
          </h1>

          {/* Currency & Sort Controls */}
          <div className="flex flex-wrap gap-4 justify-center mb-6">
            <div className="flex items-center gap-2">
              <label className="font-semibold text-gray-300">Currency:</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="px-2 py-1 rounded bg-gray-800 text-white border border-gray-600"
              >
                <option value="INR">INR ₹</option>
                <option value="USD">USD $</option>
                <option value="EUR">EUR €</option>
                <option value="GBP">GBP £</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <label className="font-semibold text-gray-300">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-2 py-1 rounded bg-gray-800 text-white border border-gray-600"
              >
                <option value="date">Date</option>
                <option value="category">Category</option>
              </select>
            </div>
          </div>

          {/* Category Buttons */}
          <div className="mb-6">
            <span className="block font-semibold text-gray-300 mb-2">
              Select Category:
            </span>
            <div className="flex flex-wrap gap-4 mb-4 justify-center">
              {categoryOptions.map((opt) => (
                <button
                  key={opt.name}
                  onClick={() => setCategory(opt.name)}
                  className={`flex flex-col items-center gap-1 px-4 py-3 rounded-2xl border-2 transition ${
                    category === opt.name
                      ? "bg-amber-400 border-amber-400 text-black"
                      : "bg-gray-800 border-gray-600 text-white hover:bg-gray-700"
                  }`}
                >
                  <span className="text-2xl">{opt.icon}</span>
                  <span className="text-sm">{opt.name}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 justify-center mb-4">
              <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="px-3 py-2 rounded bg-gray-800 border border-gray-600 w-32 text-white"
              />
              <input
                type="text"
                placeholder="Description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="px-3 py-2 rounded bg-gray-800 border border-gray-600 flex-1 min-w-[150px] text-white"
              />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="px-3 py-2 rounded bg-gray-800 border border-gray-600 text-white"
              />
              <button
                onClick={addExpense}
                className="bg-amber-400 px-6 py-2 rounded font-semibold hover:bg-amber-300 transition text-black"
              >
                Add Expense
              </button>
            </div>
          </div>

          {/* Expense List */}
          <div className="max-h-80 overflow-y-auto">
            {sortedExpenses.length === 0 ? (
              <p className="text-gray-400 text-center">
                No expenses added yet.
              </p>
            ) : (
              <ul className="space-y-2">
                {sortedExpenses.map((exp) => {
                  const catBudget = budgets[exp.category] || 0;
                  const spent = totalSpentByCategory[exp.category] || 0;
                  const overBudget = catBudget && spent > catBudget;

                  return (
                    <li
                      key={exp.id}
                      className={`flex justify-between items-center px-4 py-2 rounded ${
                        overBudget ? "bg-red-700/40" : "bg-gray-800"
                      }`}
                    >
                      <div>
                        <span className="font-semibold text-white">
                          {exp.category}
                        </span>{" "}
                        {exp.description && (
                          <span className="text-gray-400">
                            ({exp.description})
                          </span>
                        )}{" "}
                        <span className="text-gray-400">[{exp.date}]</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>
                          {currency} {exp.amount.toFixed(2)}
                        </span>
                        <button
                          onClick={() => editExpense(exp.id)}
                          className="text-blue-400 hover:text-blue-300"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => deleteExpense(exp.id)}
                          className="text-red-400 hover:text-red-300"
                        >
                          🗑️
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Daily Total */}
          <div className="mt-4 text-center font-semibold text-amber-400">
            Total for {date}: {currency} {dailyTotal.toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  );
}
