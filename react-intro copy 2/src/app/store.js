// Import configureStore function from Redux Toolkit to set up the store
import { configureStore } from "@reduxjs/toolkit";
// Import individual feature slices to compose the root reducer
import taskReducer from "../features/tasks/tasksSlice";
import authReducer from "../features/auth/authSlice";
import usersReducer from "../features/users/usersSlice";
import uiReducer from "../features/ui/uiSlice";

// Configure and export the global Redux store state
export const store = configureStore({
  // Root reducer map defining the application state structure
  reducer: {
    tasks: taskReducer, // Manages task lists, search terms, and status filters
    auth: authReducer,   // Manages authenticated user details and login states
    users: usersReducer, // Manages user directories and permissions/roles
    ui: uiReducer,       // Manages application-wide UI states such as notifications
  },
});