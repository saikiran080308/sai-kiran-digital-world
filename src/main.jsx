import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import SKDWExperience from "./SKDWExperience.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SKDWExperience />
  </StrictMode>,
);
