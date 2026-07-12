function DashboardCards() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: "20px",
        marginBottom: "20px",
      }}
    >
      <div
        style={{
          background: "#4CAF50",
          color: "white",
          padding: "25px",
          borderRadius: "15px",
        }}
      >
        <h2>Balance</h2>
        <h1>₹49,500</h1>
      </div>

      <div
        style={{
          background: "#2196F3",
          color: "white",
          padding: "25px",
          borderRadius: "15px",
        }}
      >
        <h2>Income</h2>
        <h1>₹50,000</h1>
      </div>

      <div
        style={{
          background: "#F44336",
          color: "white",
          padding: "25px",
          borderRadius: "15px",
        }}
      >
        <h2>Expense</h2>
        <h1>₹500</h1>
      </div>
    </div>
  );
}

export default DashboardCards;