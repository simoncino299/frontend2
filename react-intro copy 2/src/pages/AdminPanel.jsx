// Import hooks from react-redux to select states and dispatch action triggers
import { useDispatch, useSelector } from "react-redux";
// Import changeUserRole action creator to modify user permission groups
import { changeUserRole } from "../features/users/usersSlice";

// Page component to display list of users and allow master to edit user roles
function AdminPanel() {
  const dispatch = useDispatch();

  // Retrieve current logged in user details and user database directory
  const { user: currentUser } = useSelector((state) => state.auth);
  const { users } = useSelector((state) => state.users);

  // Function to execute user role modifications (restricted to master role)
  function handleChangeRole(id, newRole) {
    // Assert authorization: only master role is permitted to modify user permissions
    if (currentUser.role !== "master") {
      alert("Only master can change roles");
      return;
    }

    // Dispatch the permission change action payload
    dispatch(changeUserRole({ id, newRole }));
  }

  return (
    <div className="container">
      <h1>Admin Panel</h1>

      <p>Only admins and master can see this page.</p>

      <h2>Users List</h2>

      {/* Render card list of all registered users in store */}
      {users.map((user) => (
        <div key={user.id} className="task-card">
          <h3>{user.name}</h3>

          <p>Email: {user.email}</p>

          <p>
            Current Role: <strong>{user.role}</strong>
          </p>

          {/* Render modification select element only if current user is master and target user is not master */}
          {currentUser.role === "master" && user.role !== "master" && (
            <select
              value={user.role}
              onChange={(e) => handleChangeRole(user.id, e.target.value)}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          )}
        </div>
      ))}
    </div>
  );
}

export default AdminPanel;