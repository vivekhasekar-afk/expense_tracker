import { useState, useEffect } from "react";
import { useTransactions } from "../context/TransactionContext";

function TransactionForm() {
  const {
    addTransaction,
    updateTransaction,
    editingTransaction,
    setEditingTransaction,
  } = useTransactions();

  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "Expense",
    category: "General",
    date: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    if (editingTransaction) {
      setForm({
        title: editingTransaction.title || "",
        amount: editingTransaction.amount || "",
        type: editingTransaction.type || "Expense",
        category: editingTransaction.category || "General",
        date: editingTransaction.date
          ? editingTransaction.date.substring(0, 10)
          : new Date().toISOString().split("T")[0],
      });
    }
  }, [editingTransaction]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm({
      title: "",
      amount: "",
      type: "Expense",
      category: "General",
      date: new Date().toISOString().split("T")[0],
    });

    setEditingTransaction(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.amount) {
      alert("Please fill all fields");
      return;
    }

    try {
      if (editingTransaction) {
        await updateTransaction(editingTransaction._id, form);
      } else {
        await addTransaction(form);
      }

      resetForm();
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "25px",
        borderRadius: "15px",
        boxShadow: "0 8px 20px rgba(0,0,0,.08)",
        marginBottom: "30px",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>
        {editingTransaction ? "Edit Transaction" : "Add Transaction"}
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Transaction Title"
          value={form.title}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          style={inputStyle}
        />

        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          style={inputStyle}
        >
          <option>Income</option>
          <option>Expense</option>
        </select>

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          style={inputStyle}
        >
          <option>General</option>
          <option>Salary</option>
          <option>Food</option>
          <option>Shopping</option>
          <option>Travel</option>
          <option>Bills</option>
          <option>Health</option>
          <option>Education</option>
          <option>Entertainment</option>
        </select>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          style={inputStyle}
        />

        <div
          style={{
            display: "flex",
            gap: "15px",
          }}
        >
          <button
            type="submit"
            style={saveButton}
          >
            {editingTransaction ? "Update Transaction" : "Add Transaction"}
          </button>

          {editingTransaction && (
            <button
              type="button"
              onClick={resetForm}
              style={cancelButton}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "18px",
  borderRadius: "10px",
  border: "1px solid #ccc",
  fontSize: "16px",
  boxSizing: "border-box",
};

const saveButton = {
  flex: 1,
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "14px",
  borderRadius: "10px",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "bold",
};

const cancelButton = {
  flex: 1,
  background: "#ef4444",
  color: "#fff",
  border: "none",
  padding: "14px",
  borderRadius: "10px",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "bold",
};

export default TransactionForm;