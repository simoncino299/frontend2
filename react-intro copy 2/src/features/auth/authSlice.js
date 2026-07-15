// Import createSlice from Redux Toolkit to encapsulate reducer logic and actions
import { createSlice } from "@reduxjs/toolkit";
// Import async thunk action for login user operations
import { loginUser } from "./authThunks";

// Retrieve authenticated user data from LocalStorage to persist session across tabs/refresh
const savedUser = JSON.parse(localStorage.getItem("user"));

// Redux slice configuring state tracking for authentication session
const authSlice = createSlice({
  name: "auth",

  // Setup initial states basing on LocalStorage existence
  initialState: {
    user: savedUser || null,
    isAuthenticated: savedUser ? true : false,
    loading: false,
    error: null,
  },

  reducers: {
    // Reset auth states and clean user profile out of LocalStorage
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem("user");
    },
  },

  // Handlers for async lifecycle actions from loginUser thunk
  extraReducers: (builder) => {
    builder
      // Triggered when login request is sent/pending
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // Triggered on login success; populates state and stores payload to localStorage
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        localStorage.setItem("user", JSON.stringify(action.payload));
      })

      // Triggered on login rejection/error; resets auth and populates error string
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.isAuthenticated = false;
        state.error = action.payload;
      });
  },
});

// Export manual reducer action triggers
export const { logout } = authSlice.actions;

// Export default reducer to register in global Redux store configuration
export default authSlice.reducer;