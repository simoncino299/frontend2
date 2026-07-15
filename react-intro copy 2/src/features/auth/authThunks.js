// Import createAsyncThunk to handle async actions (thunks) in Redux Toolkit
import { createAsyncThunk } from "@reduxjs/toolkit";

// Mock user directory representing different application access roles (master, admin, normal user)
const fakeUsers = [
  {
    id: 1,
    name: "Master",
    email: "master@test.com",
    password: "1234",
    role: "master", // Has full administrative/user-management roles
  },
  {
    id: 2,
    name: "Admin",
    email: "admin@test.com",
    password: "1234",
    role: "admin", // Can access admin views but with some restrictions compared to Master
  },
  {
    id: 3,
    name: "User",
    email: "user@test.com",
    password: "1234",
    role: "user", // Normal client privileges
  },
];

// Async action that simulates checking user credentials and logs them in
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, thunkAPI) => {
    // Find matching email and password combination in the mock array
    const foundUser = fakeUsers.find(
      (user) =>
        user.email === credentials.email &&
        user.password === credentials.password
    );

    // If no matching user is found, reject the promise with an error message payload
    if (!foundUser) {
      return thunkAPI.rejectWithValue("Invalid email or password");
    }

    // Return the safe user payload (excluding sensitive password detail)
    return {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      role: foundUser.role,
    };
  }
);
