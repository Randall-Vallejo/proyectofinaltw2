import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { listarPacientes, listarCitas } from "../services/api";
import type { Paciente, Cita } from "../types";
import { useAuth } from "../context/AuthContext";

export default function DashboardPage({ guest = false }: { guest?: boolean }) {
  const { usuario } = useAuth();
  const [pacientes, setPacientes] = useState<Paciente[]>([]);
  const [citas, setCitas] = useState<Cita[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    Promise.all([listarPacientes(), listarCitas()]).then(([p, c]) => { setPacientes(p); setCitas(c); })
      .catch(e => setError(e instanceof Error ? e.message : "No se pudo cargar la información."))
      .finally(() => setLoading(false));
  }, []);
  return <><SEO title={guest ? "Vista de invitado" : "Panel administrativo"} description="Resumen de pacientes y citas del consultorio médico." noindex path={guest ? "/invitado" : "/admin"} />
    <section className="page-content"><div className="page-title"><div><span className="eyebrow">PANEL PRINCIPAL</span><h1>Hola, {usuario?.nombre}</h1><p>{guest ? "Consulta la información del consultorio." : "Administra pacientes y organiza las citas médicas."}</p></div>{!guest && <Link to="/pacientes" className="button">+ Nuevo paciente</Link>}</div>
      {error && <div className="alert-error" role="alert">{error}<small> Verifica que Apache y MySQL estén activos y que la API esté instalada.</small></div>}
      {loading ? <p className="loading" role="status">Cargando información...</p> : <>
        <div className="stats-grid"><article className="stat-card"><span>Pacientes registrados</span><strong>{pacientes.length}</strong><small>Registros disponibles</small></article><article className="stat-card"><span>Citas registradas</span><strong>{citas.length}</strong><small>Agenda del consultorio</small></article><article className="stat-card"><span>Citas pendientes</span><strong>{citas.filter(c => c.estado === "Pendiente").length}</strong><small>Por confirmar o atender</small></article></div>
        <section className="panel-card"><div className="panel-heading"><div><h2>Próximas citas</h2><p>Resumen de la agenda médica</p></div>{!guest && <Link to="/citas">Ver todas</Link>}</div>
          {citas.length ? <div className="table-wrap"><table><thead><tr><th>Paciente</th><th>Fecha</th><th>Hora</th><th>Motivo</th><th>Estado</th></tr></thead><tbody>{citas.slice(0,5).map(c => <tr key={c.id}><td>{c.paciente_nombre || `Paciente #${c.paciente_id}`}</td><td>{c.fecha}</td><td>{c.hora}</td><td>{c.motivo}</td><td><span className={`status status-${c.estado.toLowerCase()}`}>{c.estado}</span></td></tr>)}</tbody></table></div> : <p className="empty">Todavía no hay citas registradas.</p>}
        </section>
      </>}
    </section></>;
}
