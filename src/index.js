import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    {/* El BrowserRouter va aqui para que toda la app pueda navegar */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
