import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { TasksProvider } from "./context/TasksContext.jsx";
import { ProjectsProvider } from "./context/ProjectsContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <TasksProvider>
        <ProjectsProvider>
          <App />
        </ProjectsProvider>
      </TasksProvider>
    </BrowserRouter>
  </StrictMode>,
);
