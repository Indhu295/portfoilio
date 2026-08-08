"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

interface AdminAuthContextType {
  isAuthenticated: boolean;
  username: string | null;
  login: (user: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isLoginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = "space_portfolio_admin_auth";

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [username, setUsername] = useState<string | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);

  useEffect(() => {
    // Check saved session on mount
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.authenticated && parsed.username) {
          setIsAuthenticated(true);
          setUsername(parsed.username);
        }
      }
    } catch {
      // ignore JSON parse errors
    }
  }, []);

  const login = async (user: string, pass: string): Promise<{ success: boolean; error?: string }> => {
    const trimmedUser = user.trim();
    const trimmedPass = pass.trim();

    // Default required credentials: user: syam, password: syam
    if (
      (trimmedUser.toLowerCase() === "syam" && trimmedPass === "syam") ||
      (trimmedUser.toLowerCase() === "admin" && trimmedPass === "syam")
    ) {
      setIsAuthenticated(true);
      setUsername(trimmedUser);
      localStorage.setItem(
        AUTH_STORAGE_KEY,
        JSON.stringify({
          authenticated: true,
          username: trimmedUser,
          loginTime: new Date().toISOString(),
        })
      );
      setIsLoginModalOpen(false);
      return { success: true };
    }

    return {
      success: false,
      error: "Invalid username or password.",
    };
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUsername(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  return (
    <AdminAuthContext.Provider
      value={{
        isAuthenticated,
        username,
        login,
        logout,
        isLoginModalOpen,
        openLoginModal,
        closeLoginModal,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error("useAdminAuth must be used within an AdminAuthProvider");
  }
  return context;
};
