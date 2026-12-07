import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import DashboardLayout from "../components/DashboardLayout";
import LandingPage from "../pages/LandingPage";
import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";
import PacientesPage from "../pages/PacientesPage";
import CitasPage from "../pages/CitasPage";
import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route element={<ProtectedRoute roles={["admin"]} />}><Route element={<DashboardLayout />}>
      <Route path="/admin" element={<DashboardPage />} />
    </Route></Route>
    <Route element={<ProtectedRoute roles={["invitado"]} />}><Route element={<DashboardLayout />}>
      <Route path="/invitado" element={<DashboardPage guest />} />
    </Route></Route>
    <Route element={<ProtectedRoute roles={["admin", "invitado"]} />}><Route element={<DashboardLayout />}>
      <Route path="/pacientes" element={<PacientesPage />} />
      <Route path="/citas" element={<CitasPage />} />
    </Route></Route>
    <Route path="*" element={<NotFound />} />
  </Routes>;
}
