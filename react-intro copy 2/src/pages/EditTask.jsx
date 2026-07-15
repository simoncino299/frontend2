// Import useState to capture user input modifications locally
import { useState } from "react";
// Import useNavigate for redirect and useParams to retrieve URL parameters
import { useNavigate, useParams } from "react-router-dom";
// Import Redux hooks to dispatch and select states
import { useDispatch, useSelector } from "react-redux";
// Import action hooks to trigger global alerts and task updates
import { showNotification } from "../features/ui/uiSlice";
import { updateTask } from "../features/tasks/tasksSlice";
import HomeButton from "../components/HomeButton";

// Page component providing form controls to edit an existing task's title and status
function EditTask() {
  // Retrieve the target task ID from URL parameters
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Retrieve tasks list from Redux state
  const { tasks } = useSelector((state) => state.tasks);

  // Find the target task matching the parsed ID parameter
  const task = tasks.find((task) => task.id === Number(id));

  // Initialize input state values with matching task properties
  const [title, setTitle] = useState(task ? task.title : "");
  const [status, setStatus] = useState(
    task?.completed ? "completed" : "pending"
  );

  // Guard case: If no task is found matching the parsed ID, render a not-found UI
  if (!task) {
    return (
      <div className="container">
        <HomeButton />
        <h2>Task not found</h2>
      </div>
    );
  }

  // Handle form edit submissions and validations
  function handleSubmit(e) {
    e.preventDefault();

    // Validation: Enforce title input to not be empty
    if (!title.trim()) {
      alert("Task title is required");
      return;
    }

    // Validation: Enforce title input length constraint
    if (title.trim().length < 3) {
      alert("Task title must be at least 3 characters");
      return;
    }

    // Dispatch the update action payload to alter task details
    dispatch(
      updateTask({
        id: task.id,
        updatedTask: {
          title,
          completed: status === "completed",
        },
      })
    );

    // Dispatch the global success banner notification
    dispatch(
      showNotification({
        type: "success",
        message: "Task updated successfully",
      })
    );

    // Redirect user back to the list of tasks page
    navigate("/tasks");
  }

  return (
    <div className="container">
      {/* Home redirect link */}
      <HomeButton />

      <h1>Edit Task</h1>

      {/* Editing form inputs mapped to states */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>

        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}

export default EditTask;