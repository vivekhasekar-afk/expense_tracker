import Navbar from "../components/Navbar";
import MonthlyChart from "../components/MonthlyChart";
import PieChartComponent from "../components/PieChartComponent";
import { useTransactions } from "../context/TransactionContext";

function Reports() {
  const { transactions } = useTransactions();

  const totalIncome = transactions
    .filter((t) => t.type === "Income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === "Expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const savings = totalIncome - totalExpense;

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f4f7fb",
      }}
    >
      <Navbar />

      <div
        style={{
          marginLeft: "270px",
          width: "100%",
          padding: "30px",
        }}
      >
        <h1
          style={{
            color: "#1e293b",
            marginBottom: "10px",
          }}
        >
          Reports & Analytics
        </h1>

        <p
          style={{
            color: "#64748b",
            marginBottom: "30px",
          }}
        >
          View your financial insights and monthly reports.
        </p>

        {/* Summary Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: "20px",
            marginBottom: "30px",
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 5px 15px rgba(0,0,0,.08)",
            }}
          >
            <h3>Total Income</h3>
            <h2 style={{ color: "green" }}>
              ₹{totalIncome.toLocaleString()}
            </h2>
          </div>

          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 5px 15px rgba(0,0,0,.08)",
            }}
          >
            <h3>Total Expense</h3>
            <h2 style={{ color: "red" }}>
              ₹{totalExpense.toLocaleString()}
            </h2>
          </div>

          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 5px 15px rgba(0,0,0,.08)",
            }}
          >
            <h3>Savings</h3>
            <h2 style={{ color: "#2563eb" }}>
              ₹{savings.toLocaleString()}
            </h2>
          </div>
        </div>

        {/* Charts */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "25px",
          }}
        >
          <MonthlyChart transactions={transactions} />

          <PieChartComponent transactions={transactions} />
        </div>
      </div>
    </div>
  );
}

export default Reports;