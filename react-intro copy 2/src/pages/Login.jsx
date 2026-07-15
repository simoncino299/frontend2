// Import useState to handle form field changes locally
import { useState } from "react";
// Import useNavigate to redirect user after authenticating successfully
import { useNavigate } from "react-router-dom";
// Import reusable components
import HomeButton from "../components/HomeButton";

// Import Redux hooks to dispatch thunks and fetch loading/error states from the store
import { useDispatch, useSelector } from "react-redux";
// Import loginUser thunk to verify credentials
import { loginUser } from "../features/auth/authThunks";
// Import showNotification action to display feedback alert
import { showNotification } from "../features/ui/uiSlice";

// Page component displaying form input controls to sign users in
function Login() {
  // Local state to bind input controls for email and password
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Retrieve loading indicator and possible error message from auth store slice
  const { loading, error } = useSelector((state) => state.auth);

  // Trigger login dispatch and inspect results
  async function handleSubmit(e) {
    e.preventDefault();

    // Dispatch credentials to authenticate via loginUser thunk
    const result = await dispatch(
      loginUser({ email, password })
    );

    // If matching case indicates successful login, notify user and route to Dashboard
    if (loginUser.fulfilled.match(result)) {
      dispatch(
        showNotification({
          type: "success",
          message: "Login successful",
        })
      );
      navigate("/dashboard");
    }
  }

  return (
    <div className="container">
      <h1>Login</h1>

      {/* Login form utilizing native inputs */}
      <form onSubmit={handleSubmit} autoComplete="off">
        <input
          type="email"
          placeholder="Email"
          value={email}
          autoComplete="off"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          autoComplete="new-password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <br />
        <br />

        {/* Change button label depending on backend request status */}
        <button type="submit">
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      {/* Render validation error messages if credentials verification failed */}
      {error && <p className="error-message">{error}</p>}

      {/* Link back to home */}
      <HomeButton />
    </div>
  );
}

export default Login;