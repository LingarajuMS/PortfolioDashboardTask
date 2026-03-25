"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import type { User, UserRole } from "@/types";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isEditor: boolean;
  isViewer: boolean;
  login: (role: UserRole) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "portfolio_auth_user";

const MOCK_USERS: Record<UserRole, User> = {
  viewer: {
    id: "user-001",
    name: "John Viewer",
    email: "viewer@example.com",
    role: "viewer",
  },
  editor: {
    id: "user-002",
    name: "Jane Editor",
    email: "editor@example.com",
    role: "editor",
  },
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          setUser(JSON.parse(stored));
        } else {
          const defaultUser = MOCK_USERS.editor;
          setUser(defaultUser);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultUser));
        }
      } catch (error) {
        console.error("Error loading user from localStorage", error);
        setUser(MOCK_USERS.editor);
      }
    }
  }, []);

  const login = (role: UserRole) => {
    const mockUser = MOCK_USERS[role];
    setUser(mockUser);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
    }
  };

  const logout = () => {
    setUser(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const switchRole = (role: UserRole) => {
    login(role);
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: user !== null,
    isEditor: user?.role === "editor",
    isViewer: user?.role === "viewer",
    login,
    logout,
    switchRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

