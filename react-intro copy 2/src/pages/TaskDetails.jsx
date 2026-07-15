// Import useParams to parse route query parameters from browser URL path
import { useParams } from "react-router-dom";
// Import useSelector to select states from the global Redux store
import { useSelector } from "react-redux";
import HomeButton from "../components/HomeButton";

// Page component displaying detailed properties for a singular task item
function TaskDetails() {
  // Extract ID parameter from path
  const { id } = useParams();

  // Retrieve list of tasks from tasks store slice
  const { tasks } = useSelector((state) => state.tasks);

  // Find the target task matching the ID parameter
  const task = tasks.find((task) => task.id === Number(id));

  // Guard case: If task doesn't exist, display a not-found UI block
  if (!task) {
    return (
      <div className="container">
        <HomeButton />
        <h2>Task not found</h2>
      </div>
    );
  }

  return (
    <div className="container">
      {/* Return home link */}
      <HomeButton />

      <h1>Task Details</h1>

      {/* Render title, completion status and ID properties of target task */}
      <h2>{task.title}</h2>

      <p>Status: {task.completed ? "Completed" : "Pending"}</p>

      <p>Task ID: {task.id}</p>
    </div>
  );
}

export default TaskDetails;