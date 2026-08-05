import { createContext, useContext, type ReactNode } from "react";
import { createAuthClient } from "better-auth/react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { env } from "../../lib/env";

export const authClient = createAuthClient({ baseURL: `${env.VITE_API_URL}/api/auth` });
type AuthValue = { user: { id: string; email: string; name: string } | null; pending: boolean; signOut: () => Promise<void> };
const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const session = authClient.useSession();
  const value: AuthValue = {
    user: session.data?.user ? { id: session.data.user.id, email: session.data.user.email, name: session.data.user.name } : null,
    pending: session.isPending,
    signOut: async () => { await authClient.signOut(); },
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}

export function ProtectedRoute() {
  const { user, pending } = useAuth();
  const location = useLocation();
  if (pending) return <p>Loading session…</p>;
  return user ? <Outlet /> : <Navigate to="/login" replace state={{ from: location }} />;
}
