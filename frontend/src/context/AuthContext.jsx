import { createContext, useState, useCallback, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem(import.meta.env.VITE_AUTH_TOKEN_KEY));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Login
  const login = useCallback((userData, authToken) => {
    setUser(userData);
    setToken(authToken);
    setError(null);
    localStorage.setItem(import.meta.env.VITE_AUTH_TOKEN_KEY, authToken);
    localStorage.setItem(import.meta.env.VITE_USER_KEY, JSON.stringify(userData));
  }, []);

  // Logout
  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    setError(null);
    localStorage.removeItem(import.meta.env.VITE_AUTH_TOKEN_KEY);
    localStorage.removeItem(import.meta.env.VITE_USER_KEY);
  }, []);

  // Set error
  const setAuthError = useCallback((errorMessage) => {
    setError(errorMessage);
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem(import.meta.env.VITE_USER_KEY);
    if (savedUser && token) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem(import.meta.env.VITE_USER_KEY);
      }
    }
  }, [token]);

  const value = {
    user,
    token,
    loading,
    error,
    login,
    logout,
    setAuthError,
    clearError,
    isAuthenticated: !!token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
