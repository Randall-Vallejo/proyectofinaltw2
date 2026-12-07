import { useEffect, useState, type FormEvent } from "react";
import SEO from "../components/SEO";
import { actualizarCita, crearCita, eliminarCita, listarCitas, listarPacientes } from "../services/api";
import type { Cita, Paciente } from "../types";
import { useAuth } from "../context/AuthContext";

const vacio = { paciente_id: 0, fecha: "", hora: "", motivo: "", estado: "Pendiente" as Cita["estado"], observaciones: "" };
export default function CitasPage() {
  const { usuario } = useAuth(); const admin = usuario?.rol === "admin";
  const [items, setItems] = useState<Cita[]>([]); const [pacientes, setPacientes] = useState<Paciente[]>([]);
  const [form, setForm] = useState(vacio); const [editId, setEditId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false); const [error, setError] = useState(""); const [ok, setOk] = useState(""); const [loading, setLoading] = useState(true);
  const cargar = async () => { setLoading(true); try { const [c,p] = await Promise.all([listarCitas(), listarPacientes()]); setItems(c); setPacientes(p); setError(""); } catch(e) { setError(e instanceof Error ? e.message : "Error al cargar citas."); } finally { setLoading(false); } };
  useEffect(() => { void cargar(); }, []);
  const guardar = async (e: FormEvent) => { e.preventDefault(); setError(""); setOk(""); if (!form.paciente_id || form.motivo.trim().length < 4 || !form.fecha || !form.hora) { setError("Selecciona un paciente y completa fecha, hora y motivo (mínimo 4 caracteres)."); return; } try { if(editId) await actualizarCita(editId, form); else await crearCita(form); setOk(editId ? "Cita actualizada." : "Cita registrada."); setForm(vacio); setEditId(null); setShowForm(false); await cargar(); } catch(e) { setError(e instanceof Error ? e.message : "No se pudo guardar la cita."); } };
  const editar = (c:Cita) => {
    setForm({
      paciente_id: Number(c.paciente_id),
      fecha: String(c.fecha).slice(0, 10),
      hora: String(c.hora).slice(0, 5),
      motivo: c.motivo || "",
      estado: c.estado,
      observaciones: c.observaciones || ""
    });
    setEditId(c.id);
    setShowForm(true);
    setError("");
    setOk("");
  };
  const borrar = async (id:number) => { if(!window.confirm("¿Eliminar esta cita?")) return; try { await eliminarCita(id); setOk("Cita eliminada."); await cargar(); } catch(e) { setError(e instanceof Error ? e.message : "No se pudo eliminar."); } };
  return <><SEO title="Citas médicas" description="Consulta y administra la agenda de citas médicas." noindex path="/citas" /><section className="page-content"><div className="page-title"><div><span className="eyebrow">AGENDA</span><h1>Citas médicas</h1><p>Programa y consulta las citas del consultorio.</p></div>{admin && <button className="button" onClick={() => {setForm(vacio);setEditId(null);setShowForm(!showForm);}}>+ Nueva cita</button>}</div>
    {error && <div className="alert-error" role="alert">{error}</div>}{ok && <div className="alert-success" role="status">{ok}</div>}
    {showForm && admin && <form className="form-panel" onSubmit={guardar}><h2>{editId ? "Editar cita" : "Registrar cita"}</h2><div className="form-grid">
      <label className="wide">Paciente *<select value={form.paciente_id} onChange={e=>setForm({...form,paciente_id:Number(e.target.value)})} required><option value={0}>Selecciona un paciente</option>{pacientes.map(p=><option key={p.id} value={p.id}>{p.nombres} {p.apellidos} — {p.documento}</option>)}</select></label>
      <label>Fecha *<input type="date" min={new Date().toISOString().slice(0,10)} value={form.fecha} onChange={e=>setForm({...form,fecha:e.target.value})} required /></label>
      <label>Hora *<input type="time" value={form.hora} onChange={e=>setForm({...form,hora:e.target.value})} required /></label>
      <label>Motivo de consulta *<input value={form.motivo} onChange={e=>setForm({...form,motivo:e.target.value})} minLength={4} required /></label>
      <label>Estado<select value={form.estado} onChange={e=>setForm({...form,estado:e.target.value as Cita["estado"]})}><option>Pendiente</option><option>Confirmada</option><option>Cancelada</option><option>Atendida</option></select></label>
      <label className="wide">Observaciones<textarea rows={2} value={form.observaciones} onChange={e=>setForm({...form,observaciones:e.target.value})}/></label>
    </div><div className="form-actions"><button className="button" type="submit">{editId ? "Guardar cambios" : "Registrar cita"}</button><button className="button button-outline" type="button" onClick={()=>setShowForm(false)}>Cancelar</button></div></form>}
    <section className="panel-card"><div className="panel-heading"><div><h2>Agenda de citas</h2><p>{items.length} citas registradas</p></div></div>{loading ? <p className="loading">Cargando citas...</p> : items.length ? <div className="table-wrap"><table><thead><tr><th>Paciente</th><th>Fecha</th><th>Hora</th><th>Motivo</th><th>Estado</th>{admin && <th>Acciones</th>}</tr></thead><tbody>{items.map(c=><tr key={c.id}><td>{c.paciente_nombre || pacientes.find(p=>p.id===c.paciente_id)?.nombres || `Paciente #${c.paciente_id}`}</td><td>{c.fecha}</td><td>{c.hora}</td><td>{c.motivo}</td><td><span className={`status status-${c.estado.toLowerCase()}`}>{c.estado}</span></td>{admin && <td><div className="actions"><button onClick={()=>editar(c)}>Editar</button><button className="danger-text" onClick={()=>borrar(c.id)}>Eliminar</button></div></td>}</tr>)}</tbody></table></div> : <p className="empty">No hay citas registradas.</p>}</section>
  </section></>;
}
