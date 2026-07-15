// Import Router components from React Router for routing capability
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import global layouts and routing components
import Navbar from "../components/Navbar";
import ProtectedRoute from "../components/ProtectedRoute";

// Import page components mapped to specific routes
import Home from "../pages/Home";
import Login from "../pages/Login";
import Tasks from "../pages/Tasks";
import Notification from "../components/Notification";
import TaskDetails from "../pages/TaskDetails";
import CreateTask from "../pages/CreateTask";
import Dashboard from "../pages/Dashboard";
import AdminPanel from "../pages/AdminPanel";

// Main routing configuration component for the application
function AppRoutes() {
  return (
    <BrowserRouter>
      {/* Global Navigation Bar shown on all pages */}
      <Navbar />

      {/* Global alert notifications layer */}
      <Notification />

      {/* Route declarations mapping URLs to specific components */}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/tasks/:id" element={<TaskDetails />} />

        {/* Protected Routes requiring authentication */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/tasks/create"
          element={
            <ProtectedRoute>
              <CreateTask />
            </ProtectedRoute>
          }
        />

        {/* Protected Route requiring authentication AND admin or master privilege */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly={true}>
              <AdminPanel />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;