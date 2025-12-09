import { createContext, useContext, useState } from "react";
import api from "../api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [tokens, setTokens] = useState(
    () => JSON.parse(localStorage.getItem("tokens")) || null
  );
  const [user, setUser] = useState(
    () => JSON.parse(localStorage.getItem("user")) || null
  );

  function saveAuth(newTokens, userData) {
    setTokens(newTokens);
    setUser(userData);
    localStorage.setItem("tokens", JSON.stringify(newTokens));
    localStorage.setItem("user", JSON.stringify(userData));
  }

  function logout() {
    setTokens(null);
    setUser(null);
    localStorage.removeItem("tokens");
    localStorage.removeItem("user");
  }

  async function login(username, password) {
    const res = await api.post("/api/auth/login/", { username, password });
    const data = res.data; // {access, refresh}
    saveAuth(data, { username });
  }

  async function register(username, email, password) {
    await api.post("/api/auth/register/", { username, email, password });
  }

  const isAuthenticated = !!tokens;

  return (
    <AuthContext.Provider
      value={{ tokens, user, login, logout, register, isAuthenticated }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
