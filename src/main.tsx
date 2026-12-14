import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
// @ts-expect-error: the Vite build resolves CSS side-effect imports.
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
