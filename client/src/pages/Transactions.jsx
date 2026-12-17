
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import api from "../services/api";

function Transactions() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: "Food",
    date: new Date().toISOString().split("T")[0],
    description: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/transactions", {
        ...form,
        amount: Number(form.amount),
      });

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to add transaction"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <button
          type="button"
          className="back-btn"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft size={17} /> Back to Dashboard
        </button>

        <h1>Add Transaction</h1>
        <p>Record your income or expenses.</p>

        {error && <p className="error-message">{error}</p>}

        <label>Transaction Title</label>
        <input
          name="title"
          placeholder="e.g. Grocery shopping"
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
        <select name="type" value={form.type} onChange={handleChange}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <label>Category</label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option>Food</option>
          <option>Shopping</option>
          <option>Travel</option>
          <option>Bills</option>
          <option>Salary</option>
          <option>Education</option>
          <option>Health</option>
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

        <label>Description</label>
        <input
          name="description"
          placeholder="Optional notes"
          value={form.description}
          onChange={handleChange}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Transaction"}
        </button>
      </form>
    </div>
  );
}

export default Transactions;
