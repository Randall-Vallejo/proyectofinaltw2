import { useEffect, useState, type FormEvent } from "react";
import SEO from "../components/SEO";
import { actualizarPaciente, crearPaciente, eliminarPaciente, listarPacientes } from "../services/api";
import type { Paciente } from "../types";
import { useAuth } from "../context/AuthContext";

const vacio = { nombres: "", apellidos: "", documento: "", fecha_nacimiento: "", telefono: "", email: "", direccion: "" };
export default function PacientesPage() {
  const { usuario } = useAuth();
  const admin = usuario?.rol === "admin";
  const [items, setItems] = useState<Paciente[]>([]);
  const [form, setForm] = useState(vacio);
  const [editId, setEditId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [loading, setLoading] = useState(true);
  const cargar = async () => { setLoading(true); try { setItems(await listarPacientes()); setError(""); } catch (e) { setError(e instanceof Error ? e.message : "Error al cargar pacientes."); } finally { setLoading(false); } };
  useEffect(() => { void cargar(); }, []);
  const cambiar = (key: keyof typeof vacio, value: string) => setForm(old => ({ ...old, [key]: value }));
  const guardar = async (e: FormEvent) => {
    e.preventDefault(); setError(""); setOk("");
    if (
      form.nombres.trim().length < 2 ||
      form.apellidos.trim().length < 2 ||
      form.documento.trim().length < 4 ||
      !form.fecha_nacimiento ||
      form.telefono.trim().length < 7 ||
      !form.email.trim() ||
      !form.direccion.trim()
    ) {
      setError("Todos los campos son obligatorios. Verifica que nombres, apellidos, documento y teléfono tengan un formato válido.");
      return;
    }
    try {
      if (editId) await actualizarPaciente(editId, form); else await crearPaciente(form);
      setOk(editId ? "Paciente actualizado correctamente." : "Paciente registrado correctamente."); setForm(vacio); setEditId(null); setShowForm(false); await cargar();
    } catch (e) { setError(e instanceof Error ? e.message : "No se pudo guardar el paciente."); }
  };
  const editar = (p: Paciente) => { const { id, ...rest } = p; setForm({ ...vacio, ...rest }); setEditId(id); setShowForm(true); setOk(""); setError(""); };
  const borrar = async (id: number) => { if (!window.confirm("¿Seguro que deseas eliminar este paciente?")) return; try { await eliminarPaciente(id); setOk("Paciente eliminado."); await cargar(); } catch (e) { setError(e instanceof Error ? e.message : "No se pudo eliminar."); } };
  return <><SEO title="Pacientes" description="Consulta y administra los pacientes registrados en Centro Médico Vida." noindex path="/pacientes" /><section className="page-content"><div className="page-title"><div><span className="eyebrow">REGISTROS</span><h1>Pacientes</h1><p>Información general de los pacientes del consultorio.</p></div>{admin && <button className="button" onClick={() => { setForm(vacio); setEditId(null); setShowForm(!showForm); }}>+ Registrar paciente</button>}</div>
    {error && <div className="alert-error" role="alert">{error}</div>}{ok && <div className="alert-success" role="status">{ok}</div>}
    {showForm && admin && <form className="form-panel" onSubmit={guardar}><h2>{editId ? "Editar paciente" : "Nuevo paciente"}</h2><div className="form-grid">
      <label>Nombres *<input value={form.nombres} onChange={e => cambiar("nombres", e.target.value)} minLength={2} required /></label>
      <label>Apellidos *<input value={form.apellidos} onChange={e => cambiar("apellidos", e.target.value)} minLength={2} required /></label>
      <label>Documento *<input value={form.documento} onChange={e => cambiar("documento", e.target.value)} minLength={4} required /></label>
      <label>Fecha de nacimiento *<input type="date" max={new Date().toISOString().slice(0, 10)} value={form.fecha_nacimiento} onChange={e => cambiar("fecha_nacimiento", e.target.value)} required /></label>
      <label>Teléfono *<input type="tel" value={form.telefono} onChange={e => cambiar("telefono", e.target.value)} minLength={7} pattern="[0-9+ -]{7,20}" required /></label>
      <label>Correo electrónico *<input type="email" value={form.email} onChange={e => cambiar("email", e.target.value)} required /></label>
      <label className="wide">Dirección *<input value={form.direccion} onChange={e => cambiar("direccion", e.target.value)} required /></label>
    </div><div className="form-actions"><button className="button" type="submit">{editId ? "Guardar cambios" : "Registrar"}</button><button className="button button-outline" type="button" onClick={() => setShowForm(false)}>Cancelar</button></div></form>}
    <section className="panel-card"><div className="panel-heading"><div><h2>Listado de pacientes</h2><p>{items.length} pacientes registrados</p></div></div>{loading ? <p className="loading">Cargando pacientes...</p> : items.length ? <div className="table-wrap"><table><thead><tr><th>Paciente</th><th>Documento</th><th>Teléfono</th><th>Correo</th>{admin && <th>Acciones</th>}</tr></thead><tbody>{items.map(p => <tr key={p.id}><td><strong>{p.nombres} {p.apellidos}</strong><small>{p.fecha_nacimiento || "Fecha no registrada"}</small></td><td>{p.documento}</td><td>{p.telefono}</td><td>{p.email || "—"}</td>{admin && <td><div className="actions"><button onClick={() => editar(p)} aria-label={`Editar ${p.nombres}`}>Editar</button><button className="danger-text" onClick={() => borrar(p.id)} aria-label={`Eliminar ${p.nombres}`}>Eliminar</button></div></td>}</tr>)}</tbody></table></div> : <p className="empty">No hay pacientes registrados.</p>}</section>
  </section></>;
}
