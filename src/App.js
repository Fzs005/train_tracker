import React from "react";
import "./App.css";
import TrainStatus from "./TrainStatus";

function App() {
  return (
    <div className="app-container">
      <h1 className="title">🚆 Train Tracker</h1>
      <TrainStatus />
    </div>
  );
}

export default App;
