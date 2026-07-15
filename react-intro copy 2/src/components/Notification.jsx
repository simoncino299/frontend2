// Import hooks from react-redux to select states and dispatch action triggers
import { useDispatch, useSelector } from "react-redux";
// Import clearNotification action to dismiss notification messages
import { clearNotification } from "../features/ui/uiSlice";

// A floating or alert-like banner to show operation feedback (e.g. success, error)
function Notification() {
  const dispatch = useDispatch();
  // Select notification object from ui state slice
  const { notification } = useSelector((state) => state.ui);

  // If there is no message/notification to show, render nothing
  if (!notification) {
    return null;
  }

  return (
    // Dynamic styling class names depending on the type of notification (e.g., 'success' or 'error')
    <div className={`notification ${notification.type}`}>
      <p>{notification.message}</p>

      {/* Button to manually clear/dismiss the notification from state */}
      <button onClick={() => dispatch(clearNotification())}>
        X
      </button>
    </div>
  );
}

export default Notification;