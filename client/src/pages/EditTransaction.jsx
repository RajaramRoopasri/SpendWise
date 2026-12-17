
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import api from "../services/api";

function EditTransaction() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: "Food",
    date: "",
    description: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        const response = await api.get(`/transactions/${id}`);
        const item = response.data.transaction;

        setForm({
          title: item.title,
          amount: item.amount,
          type: item.type,
          category: item.category,
          date: new Date(item.date).toISOString().split("T")[0],
          description: item.description || "",
        });
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load transaction"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTransaction();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      await api.put(`/transactions/${id}`, {
        ...form,
        amount: Number(form.amount),
      });

      navigate("/all-transactions");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update transaction"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading transaction...</p>;

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <button
          type="button"
          className="back-btn"
          onClick={() => navigate("/all-transactions")}
        >
          <ArrowLeft size={17} /> Back to Transactions
        </button>

        <h1>Edit Transaction</h1>
        <p>Update your transaction details.</p>

        {error && <p className="error-message">{error}</p>}

        <label>Title</label>
        <input
          name="title"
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
          value={form.amount}
          onChange={handleChange}
          required
        />

        <label>Type</label>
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
          {[
            "Food",
            "Shopping",
            "Travel",
            "Bills",
            "Salary",
            "Education",
            "Health",
            "Other",
          ].map((category) => (
            <option key={category}>{category}</option>
          ))}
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
          value={form.description}
          onChange={handleChange}
        />

        <button type="submit" disabled={saving}>
          {saving ? "Updating..." : "Update Transaction"}
        </button>
      </form>
    </div>
  );
}

export default EditTransaction;
