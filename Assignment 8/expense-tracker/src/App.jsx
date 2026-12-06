
import { useState, useEffect } from "react";
import {
  Wallet,
  Search, Download
} from "lucide-react";

import Summary from "./components/Summary";
import AddTransaction from "./components/AddTransaction";
import TransactionList from "./components/TransactionList";
import Charts from "./components/Charts";

import "./App.css";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [month, setMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );

  // Save data in LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  // Add transaction
  const addTransaction = (transaction) => {
    setTransactions([
      { ...transaction, id: Date.now() },
      ...transactions
    ]);
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    setTransactions(
      transactions.filter((item) => item.id !== id)
    );
  };

  // Monthly transactions
  const monthlyTransactions = transactions.filter(
    (item) => item.date.slice(0, 7) === month
  );

  const filteredTransactions = monthlyTransactions.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || item.category === category)
  );

  const income = monthlyTransactions
    .filter((item) => item.type === "Income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const expense = monthlyTransactions
    .filter((item) => item.type === "Expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const balance = income - expense;

  // Export CSV
  const exportCSV = () => {
    const headers = ["Title", "Amount", "Type", "Category", "Date"];

    const rows = transactions.map((item) => [
      item.title,
      item.amount,
      item.type,
      item.category,
      item.date
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) =>
          `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
      ).join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "expense-tracker.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <header className="header">
        <h1><Wallet /> Expense Tracker</h1>

        <button className="export-btn" onClick={exportCSV}>
          <Download size={18} /> Export CSV
        </button>
      </header>

      <div className="welcome">
        <h2>Dashboard Overview</h2>
        <p>Manage and track your money easily.</p>
      </div>

      <div className="month-filter">
        <label>Select Month: </label>
        <input
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        />
      </div>

      <Summary
        income={income}
        expense={expense}
        balance={balance}
      />

      <div className="main-grid">
        <AddTransaction onAdd={addTransaction} />

        <div className="chart-section">
          <Charts
            transactions={monthlyTransactions}
          />
        </div>
      </div>

      <section className="transactions-section">
        <h2>Transaction History</h2>

        <div className="filters">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search transactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Education</option>
            <option>Salary</option>
            <option>Entertainment</option>
            <option>Other</option>
          </select>
        </div>

        <TransactionList
          transactions={filteredTransactions}
          onDelete={deleteTransaction}
        />
      </section>
    </div>
  );
}

export default App;
