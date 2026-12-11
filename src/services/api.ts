import axios from "axios";
import type { Cita, LoginResponse, Paciente } from "../types";

//export const API_URL = import.meta.env.VITE_API_URL || "http://localhost/consultorio-api";
export const API_URL = import.meta.env.VITE_API_URL || "https://cord-casa-transit-reflect.trycloudflare.com";

const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json", Accept: "application/json" },
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("consultorio_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

function mensajeError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || error.message || "No se pudo conectar con el servidor.";
  }
  return "Ocurrió un error inesperado.";
}

export async function iniciarSesion(email: string, password: string): Promise<LoginResponse> {
  try {
    const { data } = await api.post<LoginResponse>("/login.php", { email, password });
    if (!data.success || !data.token || !data.usuario) throw new Error(data.message || "Credenciales incorrectas.");
    return data;
  } catch (error) { throw new Error(mensajeError(error)); }
}

export async function listarPacientes(): Promise<Paciente[]> {
  try {
    const { data } = await api.get<{ success: boolean; pacientes: Paciente[] }>("/pacientes.php");
    return data.pacientes || [];
  } catch (error) { throw new Error(mensajeError(error)); }
}

export async function crearPaciente(paciente: Omit<Paciente, "id">): Promise<Paciente> {
  try {
    const { data } = await api.post<{ success: boolean; paciente: Paciente }>("/pacientes.php", paciente);
    return data.paciente;
  } catch (error) { throw new Error(mensajeError(error)); }
}

export async function actualizarPaciente(id: number, paciente: Omit<Paciente, "id">): Promise<Paciente> {
  try {
    const { data } = await api.put<{ success: boolean; paciente: Paciente }>(`/pacientes.php?id=${id}`, paciente);
    return data.paciente;
  } catch (error) { throw new Error(mensajeError(error)); }
}

export async function eliminarPaciente(id: number): Promise<void> {
  try { await api.delete(`/pacientes.php?id=${id}`); }
  catch (error) { throw new Error(mensajeError(error)); }
}

export async function listarCitas(): Promise<Cita[]> {
  try {
    const { data } = await api.get<{ success: boolean; citas: Cita[] }>("/citas.php");
    return data.citas || [];
  } catch (error) { throw new Error(mensajeError(error)); }
}

export async function crearCita(cita: Omit<Cita, "id" | "paciente_nombre">): Promise<Cita> {
  try {
    const { data } = await api.post<{ success: boolean; cita: Cita }>("/citas.php", cita);
    return data.cita;
  } catch (error) { throw new Error(mensajeError(error)); }
}

export async function actualizarCita(id: number, cita: Omit<Cita, "id" | "paciente_nombre">): Promise<Cita> {
  try {
    const { data } = await api.put<{ success: boolean; cita: Cita }>(`/citas.php?id=${id}`, cita);
    return data.cita;
  } catch (error) { throw new Error(mensajeError(error)); }
}

export async function eliminarCita(id: number): Promise<void> {
  try { await api.delete(`/citas.php?id=${id}`); }
  catch (error) { throw new Error(mensajeError(error)); }
}
