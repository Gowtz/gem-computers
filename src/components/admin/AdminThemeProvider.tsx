"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";

export type AdminTheme = "light" | "dark";

interface AdminThemeContextValue {
  theme: AdminTheme;
  toggleTheme: () => void;
}

const STORAGE_KEY = "gem-admin-theme";
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): AdminTheme {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "dark"
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
}

function getServerSnapshot(): AdminTheme {
  return "light";
}

function setStoredTheme(next: AdminTheme) {
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage errors (private browsing)
  }
  listeners.forEach((listener) => listener());
}

const AdminThemeContext = createContext<AdminThemeContextValue>({
  theme: "light",
  toggleTheme: () => {},
});

export function AdminThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleTheme = () => {
    setStoredTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <AdminThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        data-admin-theme={theme}
        className="admin-theme-root min-h-screen w-full transition-colors duration-200"
      >
        {children}
      </div>
    </AdminThemeContext.Provider>
  );
}

export function useAdminTheme() {
  return useContext(AdminThemeContext);
}
