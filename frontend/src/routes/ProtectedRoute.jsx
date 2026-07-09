import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

/**
 * Guards admin-only routes. Redirects to /admin/login if no token
 * is present in the auth slice.
 */
const ProtectedRoute = ({ children }) => {
  const { token } = useSelector((state) => state.auth);
  if (!token) return <Navigate to="/admin/login" replace />;
  return children;
};

export default ProtectedRoute;
