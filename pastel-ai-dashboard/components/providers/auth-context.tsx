"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { fetchCurrentUser, loginUser, registerUser } from "@/lib/api";

interface User {
  id: number;
  full_name: string;
  email: string;
  role: string;
  is_active: boolean;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (fullName: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem("techlens_token");
    if (savedToken) {
      setToken(savedToken);
      fetchCurrentUser()
        .then((userData) => {
          if (userData) setUser(userData);
          else localStorage.removeItem("techlens_token");
        })
        .catch(() => localStorage.removeItem("techlens_token"))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    const data = await loginUser(email, password);
    if (data.access_token) {
      localStorage.setItem("techlens_token", data.access_token);
      setToken(data.access_token);
      const userData = await fetchCurrentUser();
      setUser(userData);
    }
  };

  const register = async (fullName: string, email: string, password: string) => {
    await registerUser(fullName, email, password);
    await login(email, password);
  };

  const logout = () => {
    localStorage.removeItem("techlens_token");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
