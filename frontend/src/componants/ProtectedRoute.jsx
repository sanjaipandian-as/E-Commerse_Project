import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function ProtectedRoute({ children, roles }) {
  const { user } = useSelector((state) => state.auth);

  // If not logged in, send to login page
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If roles are specified, check if the user has one of them
  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  // If all checks pass, show the page
  return children;
}
