// Import Link component for client-side routing redirection to homepage
import { Link } from "react-router-dom";

// A reusable UI component that provides a styled button to navigate back to the landing page
function HomeButton() {
  return (
    <div style={{ marginBottom: "20px" }}>
      {/* Wrapper link navigating to the root path */}
      <Link to="/">
        <button>Go Home</button>
      </Link>
    </div>
  );
}

export default HomeButton;