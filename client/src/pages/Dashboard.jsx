
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Wallet,
  ArrowDownCircle,
  ArrowUpCircle,
  LogOut,
  Plus,
  Bell,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";
import api from "../services/api";

const COLORS = ["#7C3AED", "#A78BFA", "#C4B5FD", "#DDD6FE", "#6D28D9"];

function Dashboard() {
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await api.get("/transactions");
        setTransactions(response.data.transactions || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load transactions"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + Number(item.amount), 0);

  const expenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + Number(item.amount), 0);

  const balance = income - expenses;

  const categoryTotals = transactions
    .filter((item) => item.type === "expense")
    .reduce((result, item) => {
      const category = item.category || "Other";
      result[category] = (result[category] || 0) + Number(item.amount);
      return result;
    }, {});

  const expenseData = Object.entries(categoryTotals).map(
    ([name, value]) => ({ name, value })
  );

  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <h2 className="brand">SpendWise.</h2>
        <p className="menu-heading">MENU</p>

        <nav className="sidebar-nav">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `menu-item ${isActive ? "active" : ""}`
            }
          >
            <LayoutDashboard size={19} />
            Dashboard
          </NavLink>

          <NavLink
            to="/all-transactions"
            className={({ isActive }) =>
              `menu-item ${isActive ? "active" : ""}`
            }
          >
            <Wallet size={19} />
            Transactions
          </NavLink>

          <NavLink
            to="/expenses"
            className={({ isActive }) =>
              `menu-item ${isActive ? "active" : ""}`
            }
          >
            <ArrowDownCircle size={19} />
            Expenses
          </NavLink>

          <NavLink
            to="/income"
            className={({ isActive }) =>
              `menu-item ${isActive ? "active" : ""}`
            }
          >
            <ArrowUpCircle size={19} />
            Income
          </NavLink>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h2>Dashboard</h2>
            <p>Welcome back! Here's your financial overview.</p>
          </div>
          <Bell size={20} />
        </header>

        {error && <p className="error-message">{error}</p>}

        {loading ? (
          <p>Loading your transactions...</p>
        ) : (
          <>
            <section className="summary-grid">
              <div className="summary-card">
                <span>Total Balance</span>
                <h2>₹{balance.toLocaleString("en-IN")}</h2>
                <small>Income minus expenses</small>
              </div>

              <div className="summary-card">
                <span>Total Income</span>
                <h2>₹{income.toLocaleString("en-IN")}</h2>
                <small>All recorded income</small>
              </div>

              <div className="summary-card">
                <span>Total Expenses</span>
                <h2>₹{expenses.toLocaleString("en-IN")}</h2>
                <small>All recorded expenses</small>
              </div>
            </section>

            <section className="content-grid">
              <div className="panel">
                <h3>Expense Breakdown</h3>

                {expenseData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                      <Pie
                        data={expenseData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={95}
                        label
                      >
                        {expenseData.map((entry, index) => (
                          <Cell
                            key={entry.name}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <p>No expense data available yet.</p>
                )}
              </div>

              <div className="panel">
                <div className="panel-heading">
                  <h3>Recent Transactions</h3>

                  <button
                    className="add-btn"
                    onClick={() => navigate("/transactions")}
                  >
                    <Plus size={17} />
                    Add New
                  </button>
                </div>

                {recentTransactions.length > 0 ? (
                  recentTransactions.map((item) => (
                    <div className="transaction-row" key={item._id}>
                      <span>
                        {item.title} · {item.category}
                      </span>

                      <strong
                        className={
                          item.type === "income" ? "income" : ""
                        }
                      >
                        {item.type === "income" ? "+" : "-"} ₹
                        {Number(item.amount).toLocaleString("en-IN")}
                      </strong>
                    </div>
                  ))
                ) : (
                  <p>No transactions yet. Add your first transaction!</p>
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
