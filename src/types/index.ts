export type Rol = "admin" | "invitado";

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: Rol;
}

export interface Paciente {
  id: number;
  nombres: string;
  apellidos: string;
  documento: string;
  fecha_nacimiento: string;
  telefono: string;
  email: string;
  direccion: string;
  created_at?: string;
}

export interface Cita {
  id: number;
  paciente_id: number;
  paciente_nombre?: string;
  fecha: string;
  hora: string;
  motivo: string;
  estado: "Pendiente" | "Confirmada" | "Cancelada" | "Atendida";
  observaciones: string;
}

export interface LoginResponse {
  success: boolean;
  token: string;
  usuario: Usuario;
  message?: string;
}
