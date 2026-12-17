
import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, Wallet, LogOut } from "lucide-react";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <h2>SpendWise.</h2>

      <p>MENU</p>

      <nav>
        <NavLink to="/dashboard">
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink to="/all-transactions">
          <Wallet size={20} />
          Transactions
        </NavLink>
      </nav>

      <button onClick={handleLogout}>
        <LogOut size={20} />
        Logout
      </button>
    </aside>
  );
}

export default Sidebar;
