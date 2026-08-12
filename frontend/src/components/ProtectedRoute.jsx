import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Wrap any route element that requires login. Pass role="admin" to also
// require the admin role; otherwise any logged-in user (client or admin) passes.
export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-paper text-inkSoft">
        <span className="grid h-12 w-12 place-items-center rounded-card bg-pine text-cream">
          <span className="h-3 w-3 animate-pulse rounded-full bg-ember" />
        </span>
        <span className="text-sm font-semibold tracking-tight">Checking your session…</span>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
}
