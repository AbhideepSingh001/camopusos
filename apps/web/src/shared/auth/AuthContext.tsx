import { createContext, useContext, useState, type ReactNode } from "react";
import type { AuthUser } from "@campusos/shared-types";

/**
 * PLACEHOLDER AUTH CONTEXT
 * -------------------------
 * Frontend auth (login form, token storage, calling /api/auth/*) has NOT
 * been built yet — that's a separate task. This context exists only so
 * role-aware components (Sidebar, AppShell) have a real, typed source of
 * "current user" to read from today.
 *
 * Right now `user` defaults to a mock STUDENT for demo purposes. When real
 * auth is wired up, replace the useState initial value and the
 * login/logout functions below with real calls to /api/auth/login etc —
 * every component consuming useAuth() will keep working unchanged, since
 * the shape (AuthUser | null) won't change.
 */

interface AuthContextValue {
  user: AuthUser | null;
  login: (user: AuthUser) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const MOCK_USER: AuthUser = {
  id: "demo-user",
  email: "demo.student@campusos.dev",
  firstName: "Demo",
  lastName: "Student",
  roles: ["STUDENT"],
};

export function AuthProvider({ children }: { children: ReactNode }) {
  // TODO(auth-frontend): replace with real session restoration (e.g. from
  // a stored access token / a /api/auth/refresh call on mount).
  const [user, setUser] = useState<AuthUser | null>(MOCK_USER);

  const login = (u: AuthUser) => setUser(u);
  const logout = () => setUser(null);

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}