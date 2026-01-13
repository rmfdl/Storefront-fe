import React, { createContext, useContext, useState, useEffect } from 'react';
// import api from '../services/api';

interface AuthContextType {
  isLoggedIn: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);


// const API_BASE = 'http://localhost:4000';
// const API_BASE = 'https://ug4jqnv8t.localto.net';
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

const defaultFetchOptions: RequestInit = { credentials: 'include' };

const apiFetch = (path: string, options: RequestInit = {}) =>
  fetch(`${API_BASE}${path}`, { ...defaultFetchOptions, ...options });

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const res = await apiFetch('/auth/check');
        setIsLoggedIn(res.ok);
      } finally {
        setLoading(false);
      }
    };
    checkLogin();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const res = await apiFetch('/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        setIsLoggedIn(true);
        return true;
      }
      return false;
    } catch (error) {
      return false;
    }
  };

  const logout = async () => {
    await apiFetch('/auth/logout', { method: 'POST' });
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};