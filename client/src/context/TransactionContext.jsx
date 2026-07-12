import { createContext, useContext, useEffect, useState } from "react";
import API from "../services/api";

const TransactionContext = createContext();

export function TransactionProvider({ children }) {
  const [transactions, setTransactions] = useState([]);
  const [editingTransaction, setEditingTransaction] = useState(null);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const res = await API.get("/transactions");
      setTransactions(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const addTransaction = async (transaction) => {
    try {
      const res = await API.post(
        "/transactions",
        transaction
      );

      setTransactions((prev) => [
        res.data,
        ...prev,
      ]);
    } catch (error) {
      console.error(error);
    }
  };

  const updateTransaction = async (
    id,
    updatedData
  ) => {
    try {
      const res = await API.put(
        `/transactions/${id}`,
        updatedData
      );

      setTransactions((prev) =>
        prev.map((item) =>
          item._id === id ? res.data : item
        )
      );

      setEditingTransaction(null);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await API.delete(`/transactions/${id}`);

      setTransactions((prev) =>
        prev.filter((item) => item._id !== id)
      );
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        editingTransaction,
        setEditingTransaction,
        fetchTransactions,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
}

export const useTransactions = () =>
  useContext(TransactionContext);