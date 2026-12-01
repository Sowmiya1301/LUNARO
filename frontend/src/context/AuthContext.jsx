import { createContext, useContext, useEffect, useState } from "react";
import * as authApi from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true); // true until we know if a login cookie is valid

  useEffect(() => {
    let ignore = false;
    authApi
      .getMe()
      .then((u) => {
        if (!ignore) setUser(u);
      })
      .catch(() => {}) // no valid cookie: simply not logged in
      .finally(() => {
        if (!ignore) setChecking(false);
      });
    return () => {
      ignore = true;
    };
  }, []);

  // a data request got 401, so the session is over
  useEffect(() => {
    const onUnauthorized = () => setUser(null);
    window.addEventListener("lunaro:unauthorized", onUnauthorized);
    return () =>
      window.removeEventListener("lunaro:unauthorized", onUnauthorized);
  }, []);

  const logout = async () => {
    try {
      await authApi.logout();
    } catch {
      // we still log out on screen even if the request failed
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, checking, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
