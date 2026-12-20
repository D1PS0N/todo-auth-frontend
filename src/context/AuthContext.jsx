import { createContext, useCallback, useState } from "react";
import { apiRequest } from "../api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  // The token lives in memory only. A page refresh signs the user out.
  const [token, setToken] = useState(null);

  const logout = useCallback(() => setToken(null), []);

  const login = async (email, password) => {
    const data = await apiRequest("/api/auth/login", {
      method: "POST",
      body: { email, password },
    });
    setToken(data.token);
  };

  const register = async (name, email, password) => {
    const data = await apiRequest("/api/auth/register", {
      method: "POST",
      body: { name, email, password },
    });
    // Some backends return a token on signup, others need a separate login.
    if (data?.token) {
      setToken(data.token);
    } else {
      await login(email, password);
    }
  };

  // Authenticated request helper: adds the Bearer header and logs out on 401.
  const request = useCallback(
    (path, options = {}) =>
      apiRequest(path, { ...options, token, onUnauthorized: logout }),
    [token, logout]
  );

  return (
    <AuthContext.Provider
      value={{
        token,
        login,
        register,
        logout,
        request,
        isAuthenticated: Boolean(token),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
