import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Usuario } from "../types";
import { iniciarSesion as loginApi } from "../services/api";

interface AuthContextValue {
  usuario: Usuario | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}
const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(() => {
    const value = localStorage.getItem("consultorio_usuario");
    try { return value ? JSON.parse(value) as Usuario : null; } catch { return null; }
  });
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("consultorio_token"));

  const login = async (email: string, password: string) => {
    const response = await loginApi(email, password);
    setUsuario(response.usuario);
    setToken(response.token);
    localStorage.setItem("consultorio_usuario", JSON.stringify(response.usuario));
    localStorage.setItem("consultorio_token", response.token);
  };
  const logout = () => {
    setUsuario(null); setToken(null);
    localStorage.removeItem("consultorio_usuario");
    localStorage.removeItem("consultorio_token");
  };
  const value = useMemo(() => ({ usuario, token, login, logout }), [usuario, token]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe utilizarse dentro de AuthProvider");
  return context;
}
