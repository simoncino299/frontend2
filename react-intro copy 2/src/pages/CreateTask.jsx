// Import useState hook to manage local form input values
import { useState } from "react";
// Import useDispatch from react-redux to trigger store state modifications
import { useDispatch } from "react-redux";
// Import addTask action to append a newly created task object
import { addTask } from "../features/tasks/tasksSlice";
// Import useNavigate for programmatic routing redirection after task creation
import { useNavigate } from "react-router-dom";
// Import reusable components
import HomeButton from "../components/HomeButton";
import { showNotification } from "../features/ui/uiSlice";

// Page component providing a form interface to generate a new task item
function CreateTask() {
  // Local states to hold task title, status (completed/pending), and error/success messaging
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("pending");
  const [message, setMessage] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Handle form submission and validations
  async function handleSubmit(e) {
    e.preventDefault();

    // Validation: Check if the task title is empty or only whitespace
    if (!title.trim()) {
      setMessage("Task title is required");
      return;
    }

    // Validation: Enforce a minimum length of 3 characters for the title
    if (title.trim().length < 3) {
      setMessage("Task title must be at least 3 characters");
      return;
    }

    // Construct the new task object
    const newTask = {
      title,
      completed: status === "completed",
      userId: 1, // Default owner ID associated with mock tasks
    };

    // Dispatch action to save the task using timestamp as a unique local ID
    dispatch(
      addTask({
        id: Date.now(),
        ...newTask,
      })
    );

    // Dispatch action to display a global success notification banner
    dispatch(
      showNotification({
        type: "success",
        message: "Task created successfully",
      })
    );

    // Reset local form field states
    setTitle("");
    setStatus("pending");
    setMessage("Task created successfully");

    // Redirect the user back to the tasks list after a short UI transition delay
    setTimeout(() => {
      navigate("/tasks");
    }, 800);
  }

  return (
    <div className="container">
      {/* Redirection button back to home */}
      <HomeButton />

      <h1>Create Task</h1>

      {/* Form elements to capture task details */}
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

        <button type="submit">Create Task</button>
      </form>

      {/* Conditional message display for feedback */}
      {message && (
        <p className={message.includes("successfully") ? "success-message" : "error-message"}>
          {message}
        </p>
      )}
    </div>
  );
}

export default CreateTask;