
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import api from "../services/api";

function Expenses() {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const response = await api.get("/transactions");
        const allTransactions = response.data.transactions || [];

        setTransactions(
          allTransactions.filter((item) => item.type === "expense")
        );
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load expenses");
      } finally {
        setLoading(false);
      }
    };

    fetchExpenses();
  }, []);

  const total = transactions.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  return (
    <div className="transactions-page">
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        <ArrowLeft size={18} /> Dashboard
      </button>

      <div className="transactions-header">
        <div>
          <h1>All Expenses</h1>
          <p>View and manage your expense records.</p>
        </div>
      </div>

      <div className="summary-card">
        <span>Total Expenses</span>
        <h2>₹{total.toLocaleString("en-IN")}</h2>
      </div>

      {loading ? (
        <p>Loading expenses...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : transactions.length === 0 ? (
        <p>No expenses found.</p>
      ) : (
        <div className="transaction-table">
          <div className="table-row table-heading">
            <span>Title</span>
            <span>Category</span>
            <span>Date</span>
            <span>Amount</span>
          </div>

          {transactions.map((item) => (
            <div className="table-row" key={item._id}>
              <span>{item.title}</span>
              <span>{item.category}</span>
              <span>{new Date(item.date).toLocaleDateString("en-IN")}</span>
              <strong>- ₹{Number(item.amount).toLocaleString("en-IN")}</strong>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Expenses;
