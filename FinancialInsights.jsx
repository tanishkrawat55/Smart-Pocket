import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

// 🌟 Falling emoji icons
const floatingIcons = [
  { emoji: "🍔", left: "15%" }, { emoji: "🚌", left: "70%" },
  { emoji: "🎮", left: "10%" }, { emoji: "🛍️", left: "75%" },
  { emoji: "💡", left: "20%" }, { emoji: "💸", left: "50%" },
  { emoji: "📅", left: "60%" }, { emoji: "🍕", left: "30%" },
  { emoji: "🚗", left: "85%" }, { emoji: "🎉", left: "40%" },
  { emoji: "🏠", left: "80%" }, { emoji: "🧾", left: "15%" },
  { emoji: "📊", left: "55%" }, { emoji: "💰", left: "10%" },
  { emoji: "🧠", left: "45%" }, { emoji: "🛒", left: "85%" },
  { emoji: "📆", left: "40%" }, { emoji: "☕", left: "65%" },
];

export default function FinancialInsights() {
  const [insights, setInsights] = useState([]);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    const expenses = JSON.parse(localStorage.getItem("expenses") || "[]");
    const budgets = JSON.parse(localStorage.getItem("budgets") || "{}");
    const currency = localStorage.getItem("currency") || "INR";

    const month = new Date().toISOString().slice(0, 7);
    const monthBudgets = budgets[month] || {};

    let totalSpent = 0;
    let totalBudget = 0;

    const data = Object.keys(monthBudgets).map((cat) => {
      const spent = expenses
        .filter((e) => e.category === cat && e.date.slice(0, 7) === month)
        .reduce((s, e) => s + e.amount, 0);

      const budget = monthBudgets[cat] || 0;
      totalSpent += spent;
      totalBudget += budget;

      let advice =
        budget === 0
          ? "No budget set."
          : spent < budget * 0.7
          ? "✅ Healthy spending."
          : spent < budget
          ? "⚠ Near budget limit."
          : "🚨 Over budget!";

      return { category: cat, spent, budget, advice };
    });

    setInsights(data);
    setSummary({ totalSpent, totalBudget, currency });
  }, []);

  const exportCSV = () => {
    const rows = [
      ["Category", "Spent", "Budget"],
      ...insights.map(i => [i.category, i.spent, i.budget]),
    ];
    const csv =
      "data:text/csv;charset=utf-8," +
      rows.map(r => r.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csv);
    link.download = "financial_insights.csv";
    link.click();
  };

  return (
    <div className="relative bg-black min-h-screen text-white overflow-hidden">
      {/* 🌈 Falling Emojis */}
      {[...floatingIcons, ...floatingIcons].map((icon, i) => (
        <div
          key={i}
          className="absolute text-2xl opacity-30 animate-fall"
          style={{
            top: `-${Math.random() * 100}px`,
            left: icon.left,
            animationDuration: `${6 + Math.random() * 6}s`,
            animationDelay: `${Math.random() * 4}s`,
          }}
        >
          {icon.emoji}
        </div>
      ))}

      <style>{`
        @keyframes fall {
          0% { transform: translateY(-10vh) rotate(0); }
          100% { transform: translateY(110vh) rotate(360deg); }
        }
        .animate-fall {
          position: absolute;
          animation: fall linear infinite;
        }
      `}</style>

      <Navbar />

      <div className="flex justify-center px-6 py-12">
        <div className="bg-gray-900/90 p-8 rounded-3xl w-full max-w-5xl border border-gray-800">

          <h1 className="text-3xl font-bold text-amber-400 text-center mb-6">
            💡 Financial Insights & Reports
          </h1>

          {/* 📊 Monthly Summary */}
          {summary && (
            <div className="bg-gray-800 p-5 rounded-2xl mb-6 text-center">
              <p>Total Spent: {summary.currency} {summary.totalSpent.toFixed(2)}</p>
              <p>Total Budget: {summary.currency} {summary.totalBudget.toFixed(2)}</p>
              {summary.totalSpent > summary.totalBudget && (
                <p className="text-red-400 font-semibold mt-1">
                  ⚠ You exceeded your total budget
                </p>
              )}
            </div>
          )}

          {/* 📈 Charts (Bar style) */}
          <div className="space-y-5">
            {insights.map((item, i) => {
              const percent = item.budget
                ? Math.min((item.spent / item.budget) * 100, 100)
                : 0;

              return (
                <div key={i} className="bg-gray-800 p-4 rounded-xl">
                  <div className="flex justify-between mb-1">
                    <span className="text-amber-400 font-semibold">
                      {item.category}
                    </span>
                    <span className="text-sm text-gray-400">
                      {item.spent} / {item.budget}
                    </span>
                  </div>

                  <div className="w-full h-3 bg-gray-700 rounded-full">
                    <div
                      className={`h-3 rounded-full ${
                        item.spent > item.budget ? "bg-red-500" : "bg-amber-400"
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>

                  <p className="text-sm mt-2 text-gray-300">{item.advice}</p>
                </div>
              );
            })}
          </div>

          {/* 📄 Export */}
          <div className="mt-6 text-center">
            <button
              onClick={exportCSV}
              className="bg-amber-400 px-6 py-2 rounded font-semibold text-black hover:bg-amber-300"
            >
              Export CSV
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
