
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Pencil, Trash2, Search } from "lucide-react";
import api from "../services/api";

function TransactionList() {
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const response = await api.get("/transactions");
      setTransactions(response.data.transactions || []);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load transactions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/transactions/${id}`);
      setTransactions((previous) =>
        previous.filter((item) => item._id !== id)
      );
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete transaction");
    }
  };

  const filteredTransactions = transactions.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());

    const matchesType =
      typeFilter === "all" || item.type === typeFilter;

    return matchesSearch && matchesType;
  });

  return (
    <div className="transactions-page">
      <div className="transactions-header">
        <div>
          <button
            className="back-btn"
            onClick={() => navigate("/dashboard")}
          >
            <ArrowLeft size={17} /> Dashboard
          </button>

          <h1>All Transactions</h1>
          <p>Manage your income and expenses.</p>
        </div>

        <button
          className="add-btn"
          onClick={() => navigate("/transactions")}
        >
          <Plus size={18} /> Add Transaction
        </button>
      </div>

      <div className="transaction-tools">
        <div className="search-box">
          <Search size={18} />
          <input
            placeholder="Search title or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expenses</option>
        </select>
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className="transaction-table">
        {loading ? (
          <p>Loading transactions...</p>
        ) : filteredTransactions.length === 0 ? (
          <p>No transactions found.</p>
        ) : (
          <>
            <div className="table-row table-heading">
              <span>Title</span>
              <span>Category</span>
              <span>Date</span>
              <span>Type</span>
              <span>Amount</span>
              <span>Actions</span>
            </div>

            {filteredTransactions.map((item) => (
              <div className="table-row" key={item._id}>
                <span>{item.title}</span>
                <span>{item.category}</span>
                <span>
                  {new Date(item.date).toLocaleDateString("en-IN")}
                </span>
                <span>{item.type}</span>

                <strong className={item.type === "income" ? "income" : ""}>
                  {item.type === "income" ? "+" : "-"} ₹
                  {Number(item.amount).toLocaleString("en-IN")}
                </strong>

                <span className="action-buttons">
                  <button
                    title="Edit transaction"
                    onClick={() =>
                      navigate(`/transactions/edit/${item._id}`)
                    }
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    title="Delete transaction"
                    onClick={() => handleDelete(item._id)}
                  >
                    <Trash2 size={17} />
                  </button>
                </span>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

export default TransactionList;
