import { useEffect, useState } from "react";
import Home from "./pages/Home";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setExiting(true);
    }, 2000);

    const finishTimer = window.setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(finishTimer);
    };
  }, []);

  return (
    <>
      {loading && (
        <div className={`loading-screen ${exiting ? "loading-exit" : ""}`}>
          <div className="loading-content">
            <div className="network-loader">
              <span className="network-line line-1" />
              <span className="network-line line-2" />
              <span className="network-line line-3" />
              <span className="network-line line-4" />

              <span className="network-node node-1" />
              <span className="network-node node-2" />
              <span className="network-node node-3" />
              <span className="network-node node-4" />
              <span className="network-node node-5" />
            </div>

            <h1 className="loading-text">
              LOADING<span className="loading-dots">....</span>
            </h1>

            <p className="loading-subtitle">Welcome to Netwise!!</p>

            <div className="loading-progress">
              <div className="loading-progress-bar" />
            </div>
          </div>
        </div>
      )}

      <div className={loading ? "app-hidden" : "app-visible"}>
        <Home />
      </div>
    </>
  );
}

export default App;
