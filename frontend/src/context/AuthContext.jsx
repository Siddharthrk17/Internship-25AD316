import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// Axios instance configured to send and receive HttpOnly cookies
const api = axios.create({
  baseURL: `${API_URL}/auth`,
  withCredentials: true
});

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in when app loads
  useEffect(() => {
    async function loadUser() {
      try {
        const res = await api.get("/me");
        setUser(res.data.user);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, []);

  async function register(name, email, password) {
    const res = await api.post("/register", { name, email, password });
    return res.data;
  }

  async function login(email, password) {
    const res = await api.post("/login", { email, password });
    setUser(res.data.user);
    return res.data;
  }

  async function logout() {
    await api.post("/logout");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, api }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
