import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";   // global CSS import
import App from "./App"; // main App component

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
