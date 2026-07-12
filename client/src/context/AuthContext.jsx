import { createContext, useContext, useEffect, useState } from "react";
import API from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const register = async (formData) => {
    const res = await API.post("/auth/register", formData);

    localStorage.setItem("user", JSON.stringify(res.data));

    setUser(res.data);
  };

  const login = async (formData) => {
    const res = await API.post("/auth/login", formData);

    localStorage.setItem("user", JSON.stringify(res.data));

    setUser(res.data);
  };

  const logout = () => {
    localStorage.removeItem("user");

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);