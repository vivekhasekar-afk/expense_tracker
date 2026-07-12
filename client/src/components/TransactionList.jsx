import { FaEdit, FaTrash } from "react-icons/fa";
import { useTransactions } from "../context/TransactionContext";

function TransactionList({ transactions = [] }) {
  const {
    deleteTransaction,
    setEditingTransaction,
  } = useTransactions();

  if (transactions.length === 0) {
    return (
      <div
        style={{
          background: "#fff",
          padding: "30px",
          borderRadius: "15px",
          textAlign: "center",
          boxShadow: "0 8px 20px rgba(0,0,0,.08)",
          marginTop: "20px",
        }}
      >
        <h2>No Transactions Found</h2>
        <p>Add a new transaction or change your search.</p>
      </div>
    );
  }

  return (
    <div
      style={{
        marginTop: "30px",
      }}
    >
      <h2
        style={{
          marginBottom: "20px",
          color: "#1e293b",
        }}
      >
        Transaction History
      </h2>

      {transactions.map((item) => (
        <div
          key={item._id}
          style={{
            background: "#fff",
            padding: "20px",
            marginBottom: "15px",
            borderRadius: "15px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 8px 20px rgba(0,0,0,.08)",
            borderLeft:
              item.type === "Income"
                ? "6px solid #22c55e"
                : "6px solid #ef4444",
          }}
        >
          {/* Left */}

          <div>
            <h3
              style={{
                margin: 0,
                color: "#0f172a",
              }}
            >
              {item.title}
            </h3>

            <p
              style={{
                marginTop: "8px",
                fontSize: "18px",
                fontWeight: "bold",
                color:
                  item.type === "Income"
                    ? "#16a34a"
                    : "#dc2626",
              }}
            >
              ₹ {Number(item.amount).toLocaleString()}
            </p>

            <div
              style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap",
                marginTop: "10px",
              }}
            >
              <span
                style={{
                  background:
                    item.type === "Income"
                      ? "#dcfce7"
                      : "#fee2e2",
                  color:
                    item.type === "Income"
                      ? "#15803d"
                      : "#b91c1c",
                  padding: "5px 12px",
                  borderRadius: "20px",
                  fontWeight: "600",
                  fontSize: "13px",
                }}
              >
                {item.type}
              </span>

              <span
                style={{
                  background: "#dbeafe",
                  color: "#1d4ed8",
                  padding: "5px 12px",
                  borderRadius: "20px",
                  fontWeight: "600",
                  fontSize: "13px",
                }}
              >
                {item.category || "General"}
              </span>

              <span
                style={{
                  color: "#64748b",
                  fontSize: "13px",
                }}
              >
                📅{" "}
                {item.date
                  ? new Date(item.date).toLocaleDateString()
                  : "-"}
              </span>
            </div>
          </div>

          {/* Right */}

          <div
            style={{
              display: "flex",
              gap: "10px",
            }}
          >
            <button
              onClick={() => setEditingTransaction(item)}
              style={{
                background: "#2563eb",
                color: "#fff",
                border: "none",
                padding: "12px",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              <FaEdit />
            </button>

            <button
              onClick={() => deleteTransaction(item._id)}
              style={{
                background: "#ef4444",
                color: "#fff",
                border: "none",
                padding: "12px",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              <FaTrash />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TransactionList;