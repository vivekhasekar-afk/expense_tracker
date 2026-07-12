import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaMoneyBillWave,
  FaChartPie,
  FaCog,
  FaWallet,
  FaSignOutAlt,
  FaUserCircle,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const menuStyle = ({ isActive }) => ({
    display: "flex",
    alignItems: "center",
    gap: "14px",
    textDecoration: "none",
    color: "#fff",
    padding: "14px 18px",
    borderRadius: "12px",
    marginBottom: "12px",
    background: isActive ? "#2563eb" : "transparent",
    transition: "0.3s",
    fontSize: "17px",
    fontWeight: "500",
  });

  return (
    <div
      style={{
        width: "250px",
        height: "100vh",
        background: "#0f172a",
        color: "#fff",
        position: "fixed",
        left: 0,
        top: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "25px 20px",
        boxSizing: "border-box",
      }}
    >
      {/* Logo */}
      <div>
        <h2
          style={{
            textAlign: "center",
            marginBottom: "35px",
          }}
        >
          💰 Expense Tracker
        </h2>

        {/* User */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            background: "#1e293b",
            padding: "12px",
            borderRadius: "12px",
            marginBottom: "30px",
          }}
        >
          <FaUserCircle size={35} />

          <div>
            <div
              style={{
                fontWeight: "bold",
              }}
            >
              {user?.name || "Guest"}
            </div>

            <small>{user?.email}</small>
          </div>
        </div>

        {/* Menu */}

        <NavLink
          to="/dashboard"
          style={menuStyle}
        >
          <FaHome />
          Dashboard
        </NavLink>

        <NavLink
          to="/transactions"
          style={menuStyle}
        >
          <FaMoneyBillWave />
          Transactions
        </NavLink>

        <NavLink
          to="/reports"
          style={menuStyle}
        >
          <FaChartPie />
          Reports
        </NavLink>

        <NavLink
          to="/settings"
          style={menuStyle}
        >
          <FaCog />
          Settings
        </NavLink>
      </div>

      {/* Bottom */}

      <div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            color: "#cbd5e1",
            marginBottom: "20px",
            fontSize: "15px",
          }}
        >
          <FaWallet />
          Smart Finance
        </div>

        <button
          onClick={handleLogout}
          style={{
            width: "100%",
            padding: "14px",
            border: "none",
            borderRadius: "12px",
            background: "#ef4444",
            color: "#fff",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;