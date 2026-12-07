import { Link, NavLink } from "react-router-dom";
export default function Header() {
  return <header className="public-header">
    <Link to="/" className="brand"><span className="brand-mark">+</span><span>Centro Médico <b>Vida</b><small>Tu salud, nuestra prioridad</small></span></Link>
    <nav aria-label="Navegación principal">
      <NavLink to="/#servicios">Servicios</NavLink>
      <NavLink to="/#nosotros">Nosotros</NavLink>
      <NavLink to="/#contacto">Contacto</NavLink>
      <Link to="/login" className="button button-small">Iniciar sesión</Link>
    </nav>
  </header>;
}
