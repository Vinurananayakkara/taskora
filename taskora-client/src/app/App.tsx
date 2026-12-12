import { Navigate, Route, Routes } from "react-router-dom";

import IntroLandingPage from "../features/landing/IntroLandingPage";
import LandingPage from "../features/landing/LandingPage";
import DashboardPage from "../features/dashboard/DashboardPage";
import KanbanPage from "../components/kanban/KanbanPage";

export default function App() {
  return (
    <Routes>
      {/* New public-facing cinematic introduction */}
      <Route path="/" element={<IntroLandingPage />} />

      {/* Original Taskora marketing page remains available unchanged */}
      <Route path="/home" element={<LandingPage />} />

      {/* Existing application routes remain unchanged */}
      <Route path="/app" element={<DashboardPage />} />
      <Route path="/app/tasks" element={<DashboardPage />} />
      <Route path="/app/board" element={<KanbanPage />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
