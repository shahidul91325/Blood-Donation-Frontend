"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { api, apiGet, apiPost, setSessionExpiredHandler } from "@/lib/api";
import type { User } from "@/lib/types";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirm_password: string;
  avatar?: string;
  bloodGroup: string;
  district: string;
  upazila: string;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    try {
      const { data } = await apiGet<User>("/auth/me");
      setUser(data);
    } catch {
      setUser(null);
    }
  }, []);

  const sessionExpiredRef = useRef(false);

  useEffect(() => {
    refreshUser().finally(() => setLoading(false));
  }, [refreshUser]);

  useEffect(() => {
    setSessionExpiredHandler(() => {
      if (sessionExpiredRef.current) return;
      sessionExpiredRef.current = true;
      setUser(null);
      const path = window.location.pathname;
      if (path.startsWith("/dashboard")) {
        window.location.href = `/login?redirect=${encodeURIComponent(path)}&expired=1`;
      }
      setTimeout(() => { sessionExpiredRef.current = false; }, 2000);
    });
  }, []);

  const login = async (email: string, password: string) => {
    const result = await apiPost<{ token: string; user: User }>("/auth/login", { email, password });
    setUser(result.user);
  };

  const register = async (data: RegisterData) => {
    const result = await apiPost<{ token: string; user: User }>("/auth/register", data);
    setUser(result.user);
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      // ignore
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
