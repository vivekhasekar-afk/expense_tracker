import API from "./api";

// Get all transactions
export const getTransactions = async () => {
  const response = await API.get("/transactions");
  return response.data;
};

// Add transaction
export const addTransaction = async (transaction) => {
  const response = await API.post("/transactions", transaction);
  return response.data;
};

// Delete transaction
export const deleteTransaction = async (id) => {
  await API.delete(`/transactions/${id}`);
};