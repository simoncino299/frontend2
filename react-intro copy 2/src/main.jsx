// Import React library for JSX processing and component lifecycle
import React from "react";
// Import ReactDOM to render the application into the real DOM
import ReactDOM from "react-dom/client";
// Import the root App component that wraps our routes
import App from "./App";
// Import global stylesheets containing layout and utility classes
import "./index.css";

// Import Redux Provider to connect our Redux store to React components
import { Provider } from "react-redux";
// Import the configured Redux store instance
import { store } from "./app/store";

// Create root element and render the application within StrictMode and Redux Provider
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* Provide Redux state management store context to the entire application tree */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);