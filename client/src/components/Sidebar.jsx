import { Link } from "react-router-dom";
import {
  FaHome,
  FaMoneyBillWave,
  FaChartPie,
  FaCog,
} from "react-icons/fa";

function Sidebar() {
  return (
    <div
      style={{
        width: "250px",
        height: "100vh",
        background: "#1e293b",
        color: "white",
        padding: "20px",
        position: "fixed",
        left: 0,
        top: 0,
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>Expense Tracker</h2>

      <nav style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <Link
          to="/"
          style={{ color: "white", textDecoration: "none" }}
        >
          <FaHome /> Dashboard
        </Link>

        <Link
          to="/transactions"
          style={{ color: "white", textDecoration: "none" }}
        >
          <FaMoneyBillWave /> Transactions
        </Link>

        <Link
          to="/reports"
          style={{ color: "white", textDecoration: "none" }}
        >
          <FaChartPie /> Reports
        </Link>

        <Link
          to="/settings"
          style={{ color: "white", textDecoration: "none" }}
        >
          <FaCog /> Settings
        </Link>
      </nav>
    </div>
  );
}

export default Sidebar;