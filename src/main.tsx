import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { AdminRSVP } from "./components/AdminRSVP";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {new URLSearchParams(window.location.search).get("admin") === "rsvp" ? <AdminRSVP /> : <App />}
  </StrictMode>
);
