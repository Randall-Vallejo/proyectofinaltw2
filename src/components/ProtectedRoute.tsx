import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import type { Rol } from "../types";
export default function ProtectedRoute({ roles }: { roles: Rol[] }) {
  const { usuario } = useAuth();
  if (!usuario) return <Navigate to="/login" replace />;
  if (!roles.includes(usuario.rol)) return <Navigate to={usuario.rol === "admin" ? "/admin" : "/invitado"} replace />;
  return <Outlet />;
}
