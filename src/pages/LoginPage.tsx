import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import { useAuth } from "../context/AuthContext";
export default function LoginPage() {
  const { usuario, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  if (usuario) return <Navigate to={usuario.rol === "admin" ? "/admin" : "/invitado"} replace />;
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setError(""); setLoading(true);
    try { await login(email, password); const current = JSON.parse(localStorage.getItem("consultorio_usuario") || "null"); navigate(current?.rol === "admin" ? "/admin" : "/invitado", { replace: true }); }
    catch (e) { setError(e instanceof Error ? e.message : "No se pudo iniciar sesión."); }
    finally { setLoading(false); }
  };
  return <div className="login-screen"><SEO title="Iniciar sesión" description="Accede al portal de Centro Médico Vida." path="/login" noindex /><Link to="/" className="login-back">← Volver al inicio</Link><form className="login-card" onSubmit={submit}>
    <div className="login-logo">+</div><span className="eyebrow">PORTAL DEL PACIENTE</span><h1>Bienvenido</h1><p>Ingresa tus credenciales para continuar.</p>
    <label htmlFor="email">Correo electrónico</label><input id="email" name="email" type="email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} required />
    <label htmlFor="password">Contraseña</label><input id="password" name="password" type="password" autoComplete="current-password" minLength={6} value={password} onChange={e => setPassword(e.target.value)} required />
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="button full" type="submit" disabled={loading}>{loading ? "Verificando..." : "Iniciar sesión"}</button>
  </form></div>;
}
