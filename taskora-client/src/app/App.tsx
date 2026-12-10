import { Navigate, Route, Routes } from "react-router-dom";

import LandingPage from "../features/landing/LandingPage";
import DashboardPage from "../features/dashboard/DashboardPage";
import KanbanPage from "../components/kanban/KanbanPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/app" element={<DashboardPage />} />
      <Route path="/app/tasks" element={<DashboardPage />} />
      <Route path="/app/board" element={<KanbanPage />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
