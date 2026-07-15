// Import Link component for declarative client-side navigation
import { Link } from "react-router-dom";
// Import Redux hooks to dispatch actions and select state variables
import { useDispatch, useSelector } from "react-redux";
// Import logout action creator from auth slice
import { logout } from "../features/auth/authSlice";

// Navigation bar component present at the top of all pages
function Navbar() {
  const dispatch = useDispatch();

  // Retrieve current user and authenticated status from auth store slice
  const { user, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  // Dispatch logout action to clear credentials from state and storage
  function handleLogout() {
    dispatch(logout());
  }

  return (
    <nav>
      {/* Brand logo/title */}
      <h2 className="logo">TaskFlow</h2>

      {/* Navigation links accessible by anyone */}
      <Link to="/">Home</Link> |{" "}
      <Link to="/tasks">Tasks</Link> |{" "}
      <Link to="/tasks/create">Create Task</Link> |{" "}
      <Link to="/dashboard">Dashboard</Link> |{" "}

      {/* Conditional rendering: only show Admin link if user is admin or master */}
      {(user?.role === "admin" || user?.role === "master") && (
        <>
          <Link to="/admin">Admin</Link> |{" "}
        </>
      )}

      {/* Conditional rendering: show Login link if not logged in, otherwise show Logout button */}
      {!isAuthenticated ? (
        <Link to="/login">Login</Link>
      ) : (
        <button onClick={handleLogout}>Logout</button>
      )}
    </nav>
  );
}

export default Navbar;