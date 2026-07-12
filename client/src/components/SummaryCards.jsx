function SummaryCards({ transactions = [] }) {
  const income = transactions
    .filter((t) => t.type === "Income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const expense = transactions
    .filter((t) => t.type === "Expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = income - expense;

  const cardStyle = (color) => ({
    background: "#fff",
    borderRadius: "15px",
    padding: "25px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    borderTop: `6px solid ${color}`,
    flex: 1,
    minWidth: "220px",
    textAlign: "center",
  });

  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
        marginBottom: "30px",
      }}
    >
      <div style={cardStyle("#2563eb")}>
        <h3>Total Balance</h3>
        <h1>₹ {balance.toLocaleString()}</h1>
      </div>

      <div style={cardStyle("#16a34a")}>
        <h3>Total Income</h3>
        <h1>₹ {income.toLocaleString()}</h1>
      </div>

      <div style={cardStyle("#dc2626")}>
        <h3>Total Expense</h3>
        <h1>₹ {expense.toLocaleString()}</h1>
      </div>
    </div>
  );
}

export default SummaryCards;