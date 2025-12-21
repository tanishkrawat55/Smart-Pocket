import React, { createContext, useState, useContext } from "react";

const FinanceContext = createContext();

export const useFinance = () => useContext(FinanceContext);

export const FinanceProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);
  const [budgets, setBudgets] = useState([
    { category: "Food", limit: 5000, spent: 0 },
    { category: "Transport", limit: 2000, spent: 0 },
    { category: "Shopping", limit: 4000, spent: 0 },
  ]);

  // Add new expense and auto-update related budget
  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, expense]);

    setBudgets((prev) =>
      prev.map((b) =>
        b.category === expense.category
          ? { ...b, spent: b.spent + parseFloat(expense.amount) }
          : b
      )
    );
  };

  // Add or update budget
  const addOrUpdateBudget = (newBudget) => {
    setBudgets((prev) => {
      const exists = prev.find((b) => b.category === newBudget.category);
      if (exists) {
        return prev.map((b) =>
          b.category === newBudget.category ? newBudget : b
        );
      } else {
        return [...prev, newBudget];
      }
    });
  };

  return (
    <FinanceContext.Provider
      value={{ expenses, budgets, addExpense, addOrUpdateBudget }}
    >
      {children}
    </FinanceContext.Provider>
  );
};
