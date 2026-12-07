import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function DashboardLayout() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const salir = () => { logout(); navigate("/login"); };
  return <div className="dashboard">
    <aside className="sidebar">
      <div className="sidebar-brand"><span className="brand-mark">+</span><span>Centro Médico <b>Vida</b><small>Panel de gestión</small></span></div>
      <div className="side-user"><div className="avatar">{usuario?.nombre?.charAt(0).toUpperCase()}</div><div><strong>{usuario?.nombre}</strong><small>{usuario?.rol === "admin" ? "Administrador" : "Invitado"}</small></div></div>
      <nav className="side-nav" aria-label="Menú del panel">
        <NavLink to={usuario?.rol === "admin" ? "/admin" : "/invitado"} end>▦　Resumen</NavLink>
        <NavLink to="/pacientes">♙　Pacientes</NavLink>
        <NavLink to="/citas">▣　Citas médicas</NavLink>
      </nav>
      <button className="logout-link" onClick={salir}>↪　Cerrar sesión</button>
    </aside>
    <main className="dashboard-main"><header className="dash-top"><span>Gestión de Consultorio Médico</span><span>{usuario?.nombre} · {usuario?.rol}</span></header><Outlet /></main>
  </div>;
}
