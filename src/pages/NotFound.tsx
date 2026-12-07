import { Link } from "react-router-dom";
import SEO from "../components/SEO";
export default function NotFound() { return <><SEO title="Página no encontrada" description="La página solicitada no existe." noindex path="/404" /><main className="not-found"><span className="brand-mark">+</span><h1>404</h1><h2>Página no encontrada</h2><p>La dirección que intentas visitar no está disponible.</p><Link className="button" to="/">Volver al inicio</Link></main></>; }
