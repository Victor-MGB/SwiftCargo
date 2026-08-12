import { createContext, useContext, useState, useEffect } from "react";
import { authApi } from "../api/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("swiftcargo_token");
    const cachedUser = localStorage.getItem("swiftcargo_user");

    if (token && cachedUser) {
      setUser(JSON.parse(cachedUser));
      // Verify the token is still valid in the background.
      authApi
        .me()
        .then((res) => setUser(res.data.user))
        .catch(() => setUser(null));
    }
    setLoading(false);
  }, []);

  function persistSession(token, user) {
    localStorage.setItem("swiftcargo_token", token);
    localStorage.setItem("swiftcargo_user", JSON.stringify(user));
    setUser(user);
  }

  async function login(email, password) {
    const res = await authApi.login({ email, password });
    persistSession(res.data.token, res.data.user);
    return res.data.user;
  }

  async function register(data) {
    const res = await authApi.register(data);
    persistSession(res.data.token, res.data.user);
    return res.data.user;
  }

  function logout() {
    localStorage.removeItem("swiftcargo_token");
    localStorage.removeItem("swiftcargo_user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
