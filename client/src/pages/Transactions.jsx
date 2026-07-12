import { useState } from "react";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import { useTransactions } from "../context/TransactionContext";

function Transactions() {
  const { transactions } = useTransactions();

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");

  const filteredTransactions = transactions.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesType =
      filterType === "All" || item.type === filterType;

    return matchesSearch && matchesType;
  });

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
          Transactions
        </h1>

        <p
          style={{
            color: "#64748b",
            marginBottom: "25px",
          }}
        >
          Manage all your income and expense transactions.
        </p>

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <div
          style={{
            display: "flex",
            gap: "15px",
            marginBottom: "25px",
          }}
        >
          <select
            value={filterType}
            onChange={(e) =>
              setFilterType(e.target.value)
            }
            style={{
              padding: "12px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              width: "220px",
            }}
          >
            <option value="All">
              All Transactions
            </option>
            <option value="Income">
              Income
            </option>
            <option value="Expense">
              Expense
            </option>
          </select>
        </div>

        <TransactionForm />

        <TransactionList
          transactions={filteredTransactions}
        />
      </div>
    </div>
  );
}

export default Transactions;