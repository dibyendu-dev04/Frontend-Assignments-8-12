
import { useState } from "react";
import { PlusCircle } from "lucide-react";

function AddTransaction({ onAdd }) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "Expense",
    category: "Food",
    date: new Date().toLocaleDateString("en-CA")
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim() || Number(form.amount) <= 0) {
      alert("Please enter valid details!");
      return;
    }

    onAdd({
      ...form,
      amount: Number(form.amount)
    });

    setForm({
      title: "",
      amount: "",
      type: "Expense",
      category: "Food",
      date: new Date().toLocaleDateString("en-CA")
    });
  };

  return (
    <div className="form-card">
      <h2><PlusCircle /> Add Transaction</h2>

      <form onSubmit={handleSubmit}>
        <label>Transaction Name</label>
        <input
          name="title"
          placeholder="e.g. Shopping"
          value={form.title}
          onChange={handleChange}
          required
        />

        <label>Amount (₹)</label>
        <input
          name="amount"
          type="number"
          min="0.01"
          step="0.01"
          placeholder="Enter amount"
          value={form.amount}
          onChange={handleChange}
          required
        />

        <label>Transaction Type</label>
        <select
          name="type"
          value={form.type}
          onChange={handleChange}
        >
          <option>Expense</option>
          <option>Income</option>
        </select>

        <label>Category</label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Education</option>
          <option>Salary</option>
          <option>Entertainment</option>
          <option>Other</option>
        </select>

        <label>Date</label>
        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <button className="add-btn" type="submit">
          Add Transaction
        </button>
      </form>
    </div>
  );
}

export default AddTransaction;
