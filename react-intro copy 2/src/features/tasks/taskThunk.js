// Import createAsyncThunk to perform asynchronous API requests inside Redux actions
import { createAsyncThunk } from "@reduxjs/toolkit";
// Import axios for making HTTP requests
import axios from "axios";

// Target endpoint URLs for external JSONPlaceholder mock API
const GET_TASKS_URL = "https://jsonplaceholder.typicode.com/todos?_limit=20";
const CREATE_TASK_URL = "https://jsonplaceholder.typicode.com/todos";

// Async thunk action to fetch tasks from the mock API
export const fetchTasks = createAsyncThunk(
  "tasks/fetchTasks",
  async () => {
    // Perform GET request
    const response = await axios.get(GET_TASKS_URL);
    // Return mock task data payload
    return response.data;
  }
);

// Async thunk action to post/create a new task on the mock API
export const createTask = createAsyncThunk(
  "tasks/createTask",
  async (task) => {
    // Perform POST request sending the task details
    const response = await axios.post(CREATE_TASK_URL, task);
    // Return created task payload confirming operation success
    return response.data;
  }
);