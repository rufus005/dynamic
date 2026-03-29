import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const ADMIN_EMAILS = [
  "rufus090400@gmail.com",
  "rufus090420@gmail.com",
];

export function AdminRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  // ⏳ Wait for auth
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  // ❌ Not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // ❌ Not admin
  if (!ADMIN_EMAILS.includes(user.email || "")) {
    return <Navigate to="/" replace />;
  }

  // ✅ Admin allowed
  return <>{children}</>;
};