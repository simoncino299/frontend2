// Import useSelector hook from react-redux to retrieve global application states
import { useSelector } from "react-redux";
// Import HomeButton component to provide a homepage link
import HomeButton from "../components/HomeButton";

// Page component to display user credentials along with statistics about task completion
function Dashboard() {
  // Retrieve user session info and tasks array from Redux state
  const { user } = useSelector((state) => state.auth);
  const { tasks } = useSelector((state) => state.tasks);

  // Compute stats: total tasks count
  const totalTasks = tasks.length;

  // Compute stats: count of tasks marked as completed
  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  // Compute stats: count of tasks marked as pending (not completed)
  const pendingTasks = tasks.filter(
    (task) => !task.completed
  ).length;

  // Compute stats: percentage of completed tasks relative to total tasks
  const completionRate =
    totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0;

  return (
    <div className="container">
      {/* Redirection button back to home */}
      <HomeButton />

      <h1>Dashboard</h1>

      {/* Card showing credentials of the currently logged in user */}
      <div className="task-card">
        <h2>Welcome, {user?.name}</h2>
        <p>Email: {user?.email}</p>
        <p>Role: {user?.role}</p>
      </div>

      <h2>Task Statistics</h2>

      {/* Card showing analytical metrics regarding tasks */}
      <div className="task-card">
        <p>Total Tasks: {totalTasks}</p>
        <p>Completed Tasks: {completedTasks}</p>
        <p>Pending Tasks: {pendingTasks}</p>
        <p>Completion Rate: {completionRate}%</p>
      </div>
    </div>
  );
}

export default Dashboard;