function TransactionTable() {
  return (
    <table
      style={{
        width: "100%",
        background: "#fff",
        borderCollapse: "collapse",
        borderRadius: "10px",
        overflow: "hidden",
      }}
    >
      <thead
        style={{
          background: "#1e293b",
          color: "white",
        }}
      >
        <tr>
          <th>Title</th>
          <th>Amount</th>
          <th>Type</th>
        </tr>
      </thead>

      <tbody>
        <tr>
          <td>Salary</td>
          <td>₹50000</td>
          <td>Income</td>
        </tr>

        <tr>
          <td>Food</td>
          <td>₹500</td>
          <td>Expense</td>
        </tr>
      </tbody>
    </table>
  );
}

export default TransactionTable;