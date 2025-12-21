import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

// 🌈 Floating category icons (repeated & medium-sized)
const floatingIcons = [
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

export default function SetBudgets() {
  const [budgets, setBudgets] = useState(() => {
    const saved = localStorage.getItem("budgets");
    return saved ? JSON.parse(saved) : {};
  });

  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [currency, setCurrency] = useState(() => localStorage.getItem("currency") || "INR");
  const [selectedMonth, setSelectedMonth] = useState(() => new Date().toISOString().slice(0, 7));

  const categories = ["Food", "Transport", "Entertainment", "Shopping", "Bills", "General"];

  useEffect(() => {
    localStorage.setItem("budgets", JSON.stringify(budgets));
  }, [budgets]);

  // Calculate totals for selected month
  const categoryTotals = categories.reduce((acc, cat) => {
    acc[cat] = expenses
      .filter(
        (e) =>
          e.category === cat && e.date.slice(0, 7) === selectedMonth // month match
      )
      .reduce((sum, e) => sum + e.amount, 0);
    return acc;
  }, {});

  const setBudget = (category, amount) => {
    setBudgets((prev) => ({
      ...prev,
      [selectedMonth]: {
        ...(prev[selectedMonth] || {}),
        [category]: parseFloat(amount) || 0,
      },
    }));
  };

  const monthBudgets = budgets[selectedMonth] || {};

  const totalOverspent = categories.reduce((acc, cat) => {
    const spent = categoryTotals[cat] || 0;
    const limit = monthBudgets[cat] || 0;
    if (spent > limit && limit > 0) acc += spent - limit;
    return acc;
  }, 0);

  return (
    <div className="relative bg-black min-h-screen text-white flex flex-col overflow-hidden">
      {/* Floating Falling Emojis */}
{[...floatingIcons, ...floatingIcons].map((icon, i) => (
  <div
    key={i}
    className="absolute text-2xl opacity-30 select-none animate-fall"
    style={{
      top: `-${Math.random() * 100}px`, // start above screen
      left: icon.left,
      animationDuration: `${6 + Math.random() * 6}s`,
      animationDelay: `${Math.random() * 5}s`,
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


      <Navbar />

      <div className="flex-grow flex items-center justify-center px-4 py-10">
        <div className="relative bg-gray-900/90 backdrop-blur-lg p-8 rounded-3xl shadow-2xl w-full max-w-4xl border border-gray-800">
          <h1 className="text-3xl font-bold mb-6 text-amber-400 text-center">
            🎯 Set & Track Your Monthly Budgets
          </h1>

          {/* Month & Currency */}
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              <label className="font-semibold text-gray-300">Month:</label>
              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="px-2 py-1 rounded bg-gray-800 text-white border border-gray-600"
              />
            </div>

            <div className="flex items-center gap-2">
              <label className="font-semibold text-gray-300">Currency:</label>
              <select
                value={currency}
                onChange={(e) => {
                  setCurrency(e.target.value);
                  localStorage.setItem("currency", e.target.value);
                }}
                className="px-2 py-1 rounded bg-gray-800 text-white border border-gray-600"
              >
                <option value="INR">INR ₹</option>
                <option value="USD">USD $</option>
                <option value="EUR">EUR €</option>
                <option value="GBP">GBP £</option>
              </select>
            </div>
          </div>

          {/* Over budget alert */}
          {totalOverspent > 0 && (
            <div className="bg-red-500/20 text-red-400 border border-red-500 rounded-lg p-3 text-center font-semibold mb-4">
              ⚠️ You are over budget by {currency} {totalOverspent.toFixed(2)} this month!
            </div>
          )}

          {/* Category Cards */}
          <div className="space-y-6">
            {categories.map((cat) => {
              const total = categoryTotals[cat] || 0;
              const limit = monthBudgets[cat] || 0;
              const percentage = limit ? Math.min((total / limit) * 100, 100) : 0;
              const isOverBudget = total > limit && limit > 0;

              const icons = {
                Food: "🍔",
                Transport: "🚌",
                Entertainment: "🎮",
                Shopping: "🛍️",
                Bills: "💡",
                General: "💸",
              };

              return (
                <div
                  key={cat}
                  className={`relative p-4 rounded-2xl border-2 transition ${
                    isOverBudget
                      ? "border-red-500 bg-red-950/30"
                      : "border-gray-700 bg-gray-800"
                  }`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <h2 className="text-xl font-semibold text-amber-400 flex items-center gap-2">
                      <span>{icons[cat]}</span> {cat}
                    </h2>
                    <div className="flex gap-2 items-center">
                      <input
                        type="number"
                        placeholder="Set budget"
                        className="px-2 py-1 rounded bg-gray-900 text-white border border-gray-700 w-28"
                        value={limit || ""}
                        onChange={(e) => setBudget(cat, e.target.value)}
                      />
                      <span className="text-gray-400">{currency}</span>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-4 bg-gray-700 rounded-full">
                    <div
                      className={`h-4 rounded-full transition-all duration-500 ${
                        isOverBudget ? "bg-red-500" : "bg-amber-400"
                      }`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>

                  <p
                    className={`mt-2 text-sm ${
                      isOverBudget ? "text-red-400 font-semibold" : "text-gray-400"
                    }`}
                  >
                    Spent: {currency} {total.toFixed(2)}{" "}
                    {limit
                      ? `/ ${currency} ${limit.toFixed(2)}`
                      : "(no budget set)"}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 text-center text-sm text-gray-400">
            Budgets are saved month-wise and linked automatically to your tracked expenses.
          </div>
        </div>
      </div>
    </div>
  );
}
