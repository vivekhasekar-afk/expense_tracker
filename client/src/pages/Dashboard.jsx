import Navbar from "../components/Navbar";
import Header from "../components/Header";
import SummaryCards from "../components/SummaryCards";
import SearchBar from "../components/SearchBar";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";

import { useTransactions } from "../context/TransactionContext";
import { useState } from "react";

function Dashboard() {
  const { transactions } = useTransactions();

  const [search, setSearch] = useState("");

  const filteredTransactions = transactions
    .filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    )
    .slice(0, 5);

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
          padding: "30px",
          width: "100%",
        }}
      >
        <Header />

        <SummaryCards transactions={transactions} />

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <TransactionForm />

        <TransactionList
          transactions={filteredTransactions}
        />
      </div>
    </div>
  );
}

export default Dashboard;