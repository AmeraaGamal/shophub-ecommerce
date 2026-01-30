import { createContext, useContext, useState, useEffect } from 'react';

const AUTH_KEY = 'shop_token';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(() => localStorage.getItem(AUTH_KEY));

  useEffect(() => {
    if (token) localStorage.setItem(AUTH_KEY, token);
    else localStorage.removeItem(AUTH_KEY);
  }, [token]);

  const login = (newToken) => setTokenState(newToken);
  const logout = () => setTokenState(null);
  const isAuthenticated = !!token;

  const value = { token, login, logout, isAuthenticated };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
