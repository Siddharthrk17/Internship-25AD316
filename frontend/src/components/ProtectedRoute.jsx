import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ requiredRole, children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="box">
        <p>Checking authentication...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return (
      <div className="box">
        <h2>Access Denied</h2>
        <p className="msg error">
          You need "{requiredRole}" role to view this page.
        </p>
      </div>
    );
  }

  return children;
}

export default ProtectedRoute;
