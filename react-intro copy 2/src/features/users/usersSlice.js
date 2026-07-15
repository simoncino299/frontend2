// Import createSlice from Redux Toolkit to encapsulate reducer logic and actions
import { createSlice } from "@reduxjs/toolkit";

// Initial user list to seed application state if no data exists in LocalStorage
const defaultUsers = [
  { id: 1, name: "Master", email: "master@test.com", role: "master" },
  { id: 2, name: "Admin", email: "admin@test.com", role: "admin" },
  { id: 3, name: "User", email: "user@test.com", role: "user" },
  { id: 4, name: "Marco", email: "marco@test.com", role: "user" },
];

// Load previously saved user directory from localStorage, defaulting to seed list
const savedUsers = JSON.parse(localStorage.getItem("users")) || defaultUsers;

// Utility function to persist the users array to LocalStorage
function saveUsersToLocalStorage(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// Redux Slice managing the directory of users and their roles
const usersSlice = createSlice({
  name: "users",

  // Setup initial state
  initialState: {
    users: savedUsers,
  },

  reducers: {
    // Action to change a target user's role (ensuring 'master' role cannot be altered)
    changeUserRole(state, action) {
      const { id, newRole } = action.payload;

      const user = state.users.find((user) => user.id === id);

      // Do not allow modification of the master user's role
      if (user && user.role !== "master") {
        user.role = newRole;
        saveUsersToLocalStorage(state.users);
      }
    },
  },
});

// Export action creator for role modification
export const { changeUserRole } = usersSlice.actions;

// Export default reducer to register in global Redux store configuration
export default usersSlice.reducer;
