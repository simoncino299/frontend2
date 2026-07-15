// Import Link component for client-side routing redirection to target pathpages
import { Link } from "react-router-dom";

// Homepage component serving as the landing interface of TaskFlow
function Home() {
  return (
    <div className="container">
      <h1 className="logo">TaskFlow</h1>

      <h2>Smart Task Management System</h2>

      <p>
        Organize tasks, manage productivity, and track progress
        efficiently.
      </p>

      {/* Navigation panel containing quick access button links */}
      <div style={{ marginTop: "20px" }}>
        <Link to="/tasks">
          <button>View Tasks</button>
        </Link>

        <Link to="/tasks/create">
          <button>Create Task</button>
        </Link>

        <Link to="/dashboard">
          <button>Dashboard</button>
        </Link>

        <Link to="/login">
          <button>Login</button>
        </Link>
      </div>

      {/* Visual listing of implemented application features */}
      <div style={{ marginTop: "40px" }}>
        <h3>Features</h3>

        <p>✔ Task Creation</p>
        <p>✔ Task Filtering</p>
        <p>✔ Pagination</p>
        <p>✔ Authentication</p>
        <p>✔ Admin Role</p>
        <p>✔ API Integration</p>
      </div>
    </div>
  );
}

export default Home;