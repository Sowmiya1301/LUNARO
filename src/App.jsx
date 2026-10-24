import { Route, Routes } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import TodayTasks from "./pages/TodayTasks";
import ComingSoon from "./pages/ComingSoon";
import AllTasks from "./pages/AllTasks";
import Projects from "./pages/Projects";

function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/today" element={<TodayTasks />} />
        <Route path="*" element={<ComingSoon />} />
        <Route path="/tasks" element={<AllTasks />} />
        <Route path="/projects" element={<Projects />} />
      </Route>
    </Routes>
  );
}

export default App;
