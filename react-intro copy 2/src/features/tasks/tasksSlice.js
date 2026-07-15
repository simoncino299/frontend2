// Import createSlice from Redux Toolkit to encapsulate reducer logic and actions
import { createSlice } from "@reduxjs/toolkit";
// Import async fetchTasks thunk to fetch mock API data
import { fetchTasks } from "./taskThunk";

// Load previously saved tasks from LocalStorage, defaulting to an empty array if not present
const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Helper utility to persist the updated tasks list to LocalStorage
const saveTasksToLocalStorage = (tasks) => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

// Redux Slice managing the application's tasks state, including filtering and searching
const tasksSlice = createSlice({
  name: "tasks",

  // Initial state structure for tasks and filters
  initialState: {
    tasks: savedTasks,
    loading: false,
    error: null,
    searchTerm: "",
    statusFilter: "all", // values: 'all', 'completed', 'pending'
  },

  reducers: {
    // Action to prepend a new task to the array and sync with LocalStorage
    addTask(state, action) {
      state.tasks.unshift(action.payload);
      saveTasksToLocalStorage(state.tasks);
    },

    // Action to delete a task by filtering it out using the payload id
    deleteTask(state, action) {
      state.tasks = state.tasks.filter(
        (task) => task.id !== action.payload
      );
      saveTasksToLocalStorage(state.tasks);
    },

    // Action to set the search query term for filtering tasks
    setSearchTerm(state, action) {
      state.searchTerm = action.payload;
    },

    // Action to set the status filter (e.g. 'all', 'completed', 'pending')
    setStatusFilter(state, action) {
      state.statusFilter = action.payload;
    },

    // Action to find a specific task and modify its title or completed status
    updateTask(state, action) {
      const { id, updatedTask } = action.payload;

      const task = state.tasks.find((task) => task.id === id);

      if (task) {
        task.title = updatedTask.title;
        task.completed = updatedTask.completed;
      }

      // Persist the updated state to LocalStorage
      saveTasksToLocalStorage(state.tasks);
    },
  },

  // Handlers for async lifecycle actions from fetchTasks thunk
  extraReducers: (builder) => {
    builder
      // Triggered when fetch request is initiated/pending
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Triggered on fetch success: saves payload to state (and seeds localStorage if empty)
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        // If there are no tasks in local state/storage, seed state with API placeholders
        if (state.tasks.length === 0) {
          state.tasks = action.payload;
          saveTasksToLocalStorage(state.tasks);
        }
      })
      // Triggered on fetch rejection: records error message
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

// Export all tasks action creators generated automatically by the slice
export const {
  addTask,
  deleteTask,
  updateTask,
  setSearchTerm,
  setStatusFilter,
} = tasksSlice.actions;

// Export default reducer to register in the global Redux store configuration
export default tasksSlice.reducer;