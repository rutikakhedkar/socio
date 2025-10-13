import React from "react";
import ReactDOM from "react-dom/client";
import App from "./component/App";
import "./index.css"; // optional, if you have global CSS

// Create a root and render your main App component
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
