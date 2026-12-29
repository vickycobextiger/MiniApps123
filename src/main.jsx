import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./style.css";

const webApp = window.Telegram?.WebApp;
webApp?.ready();
webApp?.expand();

createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>
);
