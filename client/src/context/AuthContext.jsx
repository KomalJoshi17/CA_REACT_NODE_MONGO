import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api/axios.js";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    () => JSON.parse(localStorage.getItem("ewaste_user")) || null
  );
  const [token, setToken] = useState(localStorage.getItem("ewaste_token"));
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", { email, password });
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("ewaste_token", data.token);
      localStorage.setItem("ewaste_user", JSON.stringify(data.user));
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || "Login failed"
      };
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", payload);
      return { success: true, message: data.message };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || "Registration failed"
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("ewaste_token");
    localStorage.removeItem("ewaste_user");
  };

  useEffect(() => {
    const fetchMe = async () => {
      if (!token) return;
      try {
        const { data } = await api.get("/auth/me");
        setUser(data.user);
        localStorage.setItem("ewaste_user", JSON.stringify(data.user));
      } catch (err) {
        console.error("Failed to refresh session", err);
        logout();
      }
    };
    fetchMe();
  }, [token]);

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
