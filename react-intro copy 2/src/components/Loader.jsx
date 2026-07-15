// A reusable loading spinner component displayed when data fetching or asynchronous tasks are pending
function Loader() {
  return (
    <div className="loader-container">
      {/* Visual CSS spinner element */}
      <div className="spinner"></div>
      {/* Accompanying text message */}
      <p>Loading...</p>
    </div>
  );
}

export default Loader;