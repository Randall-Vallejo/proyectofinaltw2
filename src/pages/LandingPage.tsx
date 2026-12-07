import { Link } from "react-router-dom";
import Header from "../components/Header";
import SEO from "../components/SEO";

export default function LandingPage() {
  return <>
    <SEO title="Atención médica integral" description="Centro Médico Vida: atención médica, gestión de citas y cuidado integral para toda la familia." />
    <Header />
    <main>
      <section className="hero" id="inicio">
        <div className="hero-content"><span className="eyebrow">CENTRO MÉDICO · ATENCIÓN INTEGRAL</span><h1>Cuidamos de ti y de quienes más quieres.</h1><p>Atención médica cercana, profesionales comprometidos y una experiencia sencilla para organizar tu salud.</p><div className="hero-actions"><Link to="/login" className="button">Solicitar una cita</Link><a href="#servicios" className="button button-light">Conocer servicios</a></div><small className="hero-note">✦ Atención organizada y cercana</small></div>
        <div className="hero-visual"><div className="medical-symbol">+</div><div className="visual-caption"><strong>Tu bienestar primero</strong><span>Atención con calidez y confianza</span></div></div>
      </section>
      <section className="section services" id="servicios"><div className="section-heading"><span className="eyebrow">LO QUE OFRECEMOS</span><h2>Servicios para cuidar tu salud</h2><p>Una atención pensada para acompañarte en cada etapa.</p></div><div className="service-grid">
        <article className="service-card"><div className="service-icon">♡</div><h3>Medicina general</h3><p>Evaluación integral, prevención y orientación para el cuidado de tu salud.</p></article>
        <article className="service-card"><div className="service-icon">✚</div><h3>Control preventivo</h3><p>Seguimiento periódico para promover hábitos saludables y detectar riesgos.</p></article>
        <article className="service-card"><div className="service-icon">◷</div><h3>Gestión de citas</h3><p>Organiza tus consultas y revisa el estado de tus próximas citas médicas.</p></article>
      </div></section>
      <section className="about-section" id="nosotros"><div><span className="eyebrow">SOBRE NOSOTROS</span><h2>Un equipo que te escucha y te acompaña.</h2></div><p>En Centro Médico Vida creemos que una buena atención comienza con escuchar. Trabajamos para ofrecer un servicio responsable, humano y organizado, con información clara para nuestros pacientes.</p></section>
      <section className="contact-section" id="contacto"><div><span className="eyebrow">ESTAMOS PARA AYUDARTE</span><h2>Tu salud merece atención.</h2><p>Accede al portal para consultar la información y gestionar tus citas.</p></div><Link to="/login" className="button">Acceder al portal</Link></section>
    </main>
    <footer className="public-footer"><span>© {new Date().getFullYear()} Centro Médico Vida</span><span>Atención con calidez y confianza</span></footer>
  </>;
}
