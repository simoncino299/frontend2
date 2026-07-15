// Import Navigate component for programmatically redirecting users
import { Navigate } from "react-router-dom";
// Import useSelector to access authentication state from the Redux store
import { useSelector } from "react-redux";

// Higher-Order Component/Wrapper to guard routes based on authentication status and user roles
function ProtectedRoute({ children, adminOnly = false }) {
  // Fetch authentication status and logged-in user information from auth state slice
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  // If the user is not authenticated, redirect them to the Login page
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  // If the route is restricted to admins/masters and user doesn't have the privileges, redirect to dashboard
  if (
    adminOnly &&
    user.role !== "admin" &&
    user.role !== "master"
  ) {
    return <Navigate to="/dashboard" />;
  }

  // Render the protected component if authentication and authorization checks pass
  return children;
}

export default ProtectedRoute;