'use client';
import clsx from 'clsx';

import { useState, useEffect, useRef } from "react";
import { Phone, Zap, Wrench, Shield, ArrowRight, CheckCircle, Cpu, Battery, Settings, Star, ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";

const WHATSAPP = "59169916099";
const WA = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

function useCountUp(target: number, duration: number = 2000, active: boolean = false): number {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let startTime: number | null = null;
    const tick = (ts: number) => {
      if (!startTime) startTime = ts;
      const p = Math.min((ts - startTime) / duration, 1);
      setCount(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, duration, active]);
  return count;
}

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

const services = [
  { icon: Battery, title: "Mantenimiento Eléctrico", desc: "Baterías de alto voltaje, inversores, motores eléctricos y sistemas de carga. Diagnóstico especializado EV.", color: "#00d4ff" },
  { icon: Wrench, title: "Mantenimiento Convencional", desc: "Servicio completo para vehículos a gasolina y diésel con los más altos estándares técnicos del mercado.", color: "#00ff94" },
  { icon: Cpu, title: "Diagnóstico Computarizado", desc: "Equipamiento de última generación. Reportes visuales con fotos y videos entregados al cliente.", color: "#00aaff" },
  { icon: Settings, title: "Rectificación de Motores", desc: "Restauración profesional con tolerancias exactas. Precisión y pasión en cada detalle mecánico.", color: "#ffb800" },
  { icon: Zap, title: "Adaptación a GNV", desc: "Instalación y mantenimiento profesional de sistemas de gas vehicular certificados.", color: "#c084fc" },
  { icon: Shield, title: "Programa Guardián", desc: "Membresía anual premium con diagnósticos preventivos, prioridad de atención y descuentos exclusivos.", color: "#00ffcc" },
];

const statsData = [
  { value: 50, suffix: "+", label: "Clientes Meta" },
  { value: 20, suffix: "", label: "Suscriptores Guardián" },
  { value: 100, suffix: "%", label: "Transparencia" },
  { value: 2, suffix: "", label: "Alianzas Estratégicas" },
];

const values = ["Confianza", "Excelencia", "Transparencia", "Sostenibilidad"];

const plans = [
  {
    type: "Convencional",
    price: "600",
    color: "#00d4ff",
    badge: null as string | null,
    features: [
      "2 diagnósticos preventivos/año",
      "Atención prioritaria sin turno",
      "15% descuento en repuestos",
      "Asesoría para vehículos eléctricos",
      "Historial digital del vehículo",
    ],
  },
  {
    type: "Eléctrico",
    price: "900",
    color: "#00ff94",
    badge: "RECOMENDADO" as string | null,
    features: [
      "2 diagnósticos especializados/año",
      "Atención prioritaria sin turno",
      "15% descuento en repuestos",
      "Asesoría técnica avanzada EV",
      "Historial digital del vehículo",
    ],
  },
];

const differentiators = [
  { icon: Zap, title: "Especialización Visible", desc: "Los que más saben de vehículos eléctricos en La Paz. Diagnóstico computarizado de última generación.", color: "#00d4ff" },
  { icon: Star, title: "Transparencia Radical", desc: "Video del diagnóstico, reportes claros, precios cerrados. Sin sorpresas. Sin costos ocultos.", color: "#ffb800" },
  { icon: ArrowRight, title: "Transición Inteligente", desc: "Te acompañamos del mundo convencional al eléctrico. Asesoría gratuita para tu próximo vehículo.", color: "#00ff94" },
];

// Stats component separado para evitar hooks en .map()
function StatItem({ value, suffix, label, active }: { value: number; suffix: string; label: string; active: boolean }) {
  const count = useCountUp(value, 1800, active);
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(36px, 5vw, 56px)", color: "#00d4ff", lineHeight: 1 }}>
        {count}{suffix}
      </div>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 8, textTransform: "uppercase" as const, letterSpacing: "0.15em" }}>{label}</div>
    </div>
  );
}

// Card con animación de scroll
function RevealCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useScrollReveal();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

export default function DiddysMotors() {
  const [menuOpen, setMenuOpen] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsActive, setStatsActive] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsActive(true); }, { threshold: 0.3 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  // Cerrar menú al hacer click en un link
  const handleNavClick = () => setMenuOpen(false);

  return (
    <div style={{ background: "#020408", color: "#fff", fontFamily: "'Syne', 'Rajdhani', sans-serif", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        a { text-decoration: none; color: inherit; }

        .nav-link { font-family: 'DM Sans', sans-serif; font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(255,255,255,0.45); transition: color 0.2s; }
        .nav-link:hover { color: #00d4ff; }

        .glow-btn { position: relative; overflow: hidden; transition: transform 0.2s, box-shadow 0.2s; cursor: pointer; }
        .glow-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 40px rgba(0,212,255,0.35) !important; }
        .glow-btn:active { transform: scale(0.98); }

        .service-card { background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06); border-radius: 20px; padding: 28px; transition: all 0.3s; cursor: default; }
        .service-card:hover { background: rgba(255,255,255,0.04); border-color: rgba(0,212,255,0.2); transform: translateY(-4px); }

        .pill { display: inline-flex; align-items: center; gap: 6px; border: 1px solid rgba(255,255,255,0.1); border-radius: 100px; padding: 6px 16px; font-family: 'DM Sans', sans-serif; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #00d4ff; }

        @keyframes float1 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(-20px,-30px) scale(1.05)} }
        @keyframes float2 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(20px,25px) scale(0.95)} }
        @keyframes float3 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-15px,20px)} }
        @keyframes scan { 0%{background-position:0% 0%} 100%{background-position:0% 100%} }
        @keyframes pulse-ring { 0%{transform:scale(1);opacity:0.6} 100%{transform:scale(2.8);opacity:0} }
        @keyframes bounce { 0%,100%{transform:translateY(0) translateX(-50%)} 50%{transform:translateY(8px) translateX(-50%)} }
        @keyframes slideIn { from{opacity:0;transform:translateY(-10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes logoGlow { 0%,100%{filter:drop-shadow(0 0 30px rgba(0,212,255,0.3))} 50%{filter:drop-shadow(0 0 60px rgba(0,212,255,0.6)) drop-shadow(0 0 100px rgba(0,255,148,0.2))} }

        .hero-logo { animation: logoGlow 4s ease-in-out infinite; }
        .animate-fadeup { animation: fadeUp 0.8s ease forwards; }
        .delay-1 { animation-delay: 0.15s; opacity: 0; }
        .delay-2 { animation-delay: 0.35s; opacity: 0; }
        .delay-3 { animation-delay: 0.55s; opacity: 0; }
        .delay-4 { animation-delay: 0.75s; opacity: 0; }

        @media (max-width: 768px) {
          .grid-3 { grid-template-columns: 1fr 1fr !important; }
          .grid-2 { grid-template-columns: 1fr !important; }
          .hide-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (max-width: 480px) {
          .grid-3 { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* ─── NAVBAR ─── */}
      <nav style={{ position: "fixed", top: 0, width: "100%", zIndex: 100 }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(2,4,8,0.88)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.04)" }} />
        <div style={{ position: "relative", maxWidth: 1280, margin: "0 auto", padding: "0 28px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>

          {/* Logo en navbar */}
          <a href="#" style={{ display: "flex", alignItems: "center" }}>
            <Image
              src="/didi.png"
              alt="Diddys Motors"
              width={120}
              height={42}
              style={{ height: 40, width: "auto", objectFit: "contain" }}
            />
          </a>

          <div className="hide-mobile" style={{ display: "flex", gap: 36 }}>
            {["servicios", "guardian", "redes", "contacto"].map(s => (
              <a key={s} href={`#${s}`} className="nav-link">
                {s === "guardian" ? "Guardián" : s === "redes" ? "Redes" : s.charAt(0).toUpperCase() + s.slice(1)}
              </a>
            ))}
          </div>

          <a href={WA("Hola Diddys Motors")} target="_blank" className={clsx('glow-btn', 'hide-mobile')}
            style={{ background: "linear-gradient(135deg, #00d4ff, #00ff94)", color: "#000", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: "0.08em", padding: "10px 22px", borderRadius: 100, display: "flex", alignItems: "center", gap: 8, boxShadow: "0 4px 20px rgba(0,212,255,0.2)" }}>
            <Phone size={14} /> WhatsApp
          </a>

          <button className="show-mobile" onClick={() => setMenuOpen(!menuOpen)}
            style={{ display: "none", background: "none", border: "none", color: "#fff", cursor: "pointer", padding: 4 }}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div style={{ position: "absolute", top: "100%", left: 0, right: 0, background: "rgba(2,4,8,0.97)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "20px 28px", animation: "slideIn 0.2s ease" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 20 }}>
              {["servicios", "guardian", "redes", "contacto"].map(s => (
                <a key={s} href={`#${s}`} className="nav-link" onClick={handleNavClick} style={{ fontSize: 13, color: "rgba(255,255,255,0.7)" }}>
                  {s === "guardian" ? "Guardián" : s === "redes" ? "Redes" : s.charAt(0).toUpperCase() + s.slice(1)}
                </a>
              ))}
            </div>
            <a href={WA("Hola Diddys Motors")} target="_blank" className="glow-btn" onClick={handleNavClick}
              style={{ display: "inline-flex", background: "linear-gradient(135deg, #00d4ff, #00ff94)", color: "#000", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 13, padding: "12px 24px", borderRadius: 100, alignItems: "center", gap: 8 }}>
              <Phone size={15} /> Escribir por WhatsApp
            </a>
          </div>
        )}
      </nav>

      {/* ─── HERO ─── */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "10%", left: "5%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,255,0.07) 0%, transparent 70%)", animation: "float1 12s ease-in-out infinite", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "5%", right: "5%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,255,148,0.05) 0%, transparent 70%)", animation: "float2 14s ease-in-out infinite", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "40%", right: "20%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 70%)", animation: "float3 9s ease-in-out infinite", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(0,212,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.025) 1px, transparent 1px)", backgroundSize: "80px 80px", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 45%, rgba(0,212,255,0.02) 50%, transparent 55%)", backgroundSize: "100% 200%", animation: "scan 8s linear infinite", pointerEvents: "none" }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 1100, width: "100%", margin: "0 auto", padding: "120px 28px 80px", textAlign: "center" }}>

          {/* Badge */}
          <div className={clsx('animate-fadeup', 'delay-1')} style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 32 }}>
            <span className="pill">
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#00d4ff", display: "inline-block", position: "relative" }}>
                <span style={{ position: "absolute", inset: -3, border: "1px solid #00d4ff", borderRadius: "50%", animation: "pulse-ring 2s ease-out infinite" }} />
              </span>
              Especialistas en Movilidad Eléctrica · La Paz, Bolivia
            </span>
          </div>

          {/* Logo grande en hero */}
          <div className={clsx('animate-fadeup', 'delay-2')} style={{ marginBottom: 32 }}>
            <Image
              src="/didi.png"
              alt="Diddys Motors"
              width={420}
              height={160}
              className="hero-logo"
              style={{ margin: "0 auto", maxWidth: "90%", height: "auto", objectFit: "contain" }}
              priority
            />
          </div>

          <h1 className={clsx('animate-fadeup', 'delay-3')} style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(36px, 6vw, 76px)", lineHeight: 0.95, letterSpacing: "-0.02em", marginBottom: 24 }}>
            <span style={{ display: "block", color: "rgba(255,255,255,0.9)" }}>EL TALLER QUE</span>
            <span style={{ display: "block", background: "linear-gradient(90deg, #00d4ff 0%, #7af5c8 50%, #00ff94 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>EL FUTURO</span>
            <span style={{ display: "block", color: "rgba(255,255,255,0.9)" }}>NECESITA</span>
          </h1>

          <p className={clsx('animate-fadeup', 'delay-3')} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(15px, 2vw, 20px)", color: "rgba(255,255,255,0.45)", maxWidth: 600, margin: "0 auto 48px", lineHeight: 1.6 }}>
            Diagnóstico computarizado, transparencia radical y especialización en vehículos eléctricos y convencionales.
          </p>

          <div className={clsx('animate-fadeup', 'delay-4')} style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#contacto" className="glow-btn"
              style={{ background: "linear-gradient(135deg, #00d4ff, #00ff94)", color: "#000", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15, padding: "16px 36px", borderRadius: 14, display: "flex", alignItems: "center", gap: 10, boxShadow: "0 8px 32px rgba(0,212,255,0.25)" }}>
              Agenda tu Diagnóstico <ArrowRight size={18} />
            </a>
            <a href={WA("Hola Diddys Motors, quiero un diagnóstico")} target="_blank" className="glow-btn"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.12)", color: "#fff", fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: 15, padding: "16px 36px", borderRadius: 14, display: "flex", alignItems: "center", gap: 10 }}>
              <Phone size={16} style={{ color: "#00d4ff" }} /> WhatsApp
            </a>
          </div>

          <div style={{ position: "absolute", bottom: 40, left: "50%", color: "rgba(255,255,255,0.2)", animation: "bounce 2s ease-in-out infinite" }}>
            <ChevronDown size={26} />
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <div ref={statsRef} style={{ borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "56px 28px" }}>
        <div className="grid-3" style={{ maxWidth: 960, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
          {statsData.map((s, i) => (
            <StatItem key={i} value={s.value} suffix={s.suffix} label={s.label} active={statsActive} />
          ))}
        </div>
      </div>

      {/* ─── FILOSOFÍA ─── */}
      <section style={{ padding: "100px 28px", position: "relative" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <RevealCard>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#00d4ff", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16 }}>Nuestra filosofía</div>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(28px, 3.5vw, 48px)", lineHeight: 1.1, marginBottom: 24 }}>
                No competimos por precio.<br />
                <span style={{ color: "#00d4ff" }}>Competimos por confianza.</span>
              </h2>
              <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.45)", lineHeight: 1.8, fontSize: 16, marginBottom: 36 }}>
                En Diddys Motors, cada diagnóstico viene con fotos y reportes claros. El cliente toma decisiones informadas, con precios cerrados y sin costos ocultos. Eso es <strong style={{ color: "#fff" }}>transparencia radical</strong>.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {["Diagnóstico visual con fotos y videos", "Precios cerrados sin sorpresas", "Solo los servicios que realmente necesitas", "Personal técnico certificado"].map((v, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "rgba(255,255,255,0.7)" }}>
                    <CheckCircle size={16} style={{ color: "#00d4ff", flexShrink: 0 }} /> {v}
                  </div>
                ))}
              </div>
            </RevealCard>

            <RevealCard delay={150}>
              <div style={{ position: "relative" }}>
                <div style={{ position: "absolute", inset: -20, background: "radial-gradient(ellipse at center, rgba(0,212,255,0.06) 0%, transparent 70%)", borderRadius: 32 }} />
                <div style={{ position: "relative", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 28, padding: 40 }}>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.18em", marginBottom: 20 }}>Misión</div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.65)", lineHeight: 1.8, fontSize: 17, fontStyle: "italic", marginBottom: 32, borderLeft: "2px solid #00d4ff", paddingLeft: 20 }}>
                    "Proveer soluciones integrales de movilidad mediante un servicio técnico especializado y un compromiso inquebrantable con la seguridad del cliente."
                  </p>
                  <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 24 }}>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", letterSpacing: "0.18em", marginBottom: 14 }}>Valores</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                      {values.map(v => (
                        <span key={v} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#00d4ff", background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.2)", padding: "6px 14px", borderRadius: 100 }}>{v}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </RevealCard>
          </div>
        </div>
      </section>

      {/* ─── SERVICIOS ─── */}
      <section id="servicios" style={{ padding: "100px 28px", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,212,255,0.03) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <RevealCard>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#00d4ff", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 14 }}>Lo que hacemos</div>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(32px, 5vw, 52px)" }}>Nuestros Servicios</h2>
            </div>
          </RevealCard>
          <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {services.map((s, i) => (
              <RevealCard key={i} delay={i * 80}>
                <div className="service-card" style={{ height: "100%" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 14, background: `${s.color}18`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 22 }}>
                    <s.icon size={21} style={{ color: s.color }} />
                  </div>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 17, marginBottom: 12, color: "#fff" }}>{s.title}</h3>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.42)", lineHeight: 1.7 }}>{s.desc}</p>
                  <div style={{ marginTop: 20, height: 2, width: 40, background: `linear-gradient(90deg, ${s.color}, transparent)`, borderRadius: 2 }} />
                </div>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROGRAMA GUARDIÁN ─── */}
      <section id="guardian" style={{ padding: "100px 28px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 100% 80% at 50% 50%, rgba(0,255,148,0.04) 0%, transparent 60%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1000, margin: "0 auto", position: "relative" }}>
          <RevealCard>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#00ff94", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 14 }}>Membresía Anual</div>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(32px, 5vw, 52px)", marginBottom: 16 }}>
                Programa{" "}
                <span style={{ background: "linear-gradient(90deg, #00d4ff, #00ff94)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Guardián</span>
              </h2>
              <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.45)", fontSize: 17, maxWidth: 480, margin: "0 auto" }}>
                Tu vehículo siempre protegido. Diagnósticos preventivos, prioridad total y descuentos exclusivos todo el año.
              </p>
            </div>
          </RevealCard>

          <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {plans.map((plan, i) => (
              <RevealCard key={i} delay={i * 120}>
                <div style={{ position: "relative", background: `${plan.color}08`, border: `1px solid ${plan.color}30`, borderRadius: 28, padding: 40, overflow: "hidden", height: "100%" }}>
                  <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: "50%", background: `${plan.color}10`, pointerEvents: "none" }} />
                  {plan.badge && (
                    <div style={{ position: "absolute", top: 20, right: 20, background: plan.color, color: "#000", fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 10, letterSpacing: "0.12em", padding: "5px 14px", borderRadius: 100 }}>
                      {plan.badge}
                    </div>
                  )}
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 6 }}>{plan.type}</div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 6 }}>
                    <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 56, color: plan.color, lineHeight: 1 }}>Bs. {plan.price}</span>
                  </div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.3)", marginBottom: 32 }}>por año</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 36 }}>
                    {plan.features.map((f, j) => (
                      <div key={j} style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.65)" }}>
                        <CheckCircle size={15} style={{ color: plan.color, flexShrink: 0 }} /> {f}
                      </div>
                    ))}
                  </div>
                  <a href={WA(`Hola, quiero info del Programa Guardián ${plan.type}`)} target="_blank" className="glow-btn"
                    style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: plan.color, color: "#000", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, padding: "14px", borderRadius: 14, width: "100%", boxShadow: `0 4px 20px ${plan.color}30` }}>
                    Suscribirme <ArrowRight size={15} />
                  </a>
                </div>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── DIFERENCIADORES ─── */}
      <section style={{ padding: "80px 28px", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {differentiators.map((d, i) => (
              <RevealCard key={i} delay={i * 100}>
                <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 24, padding: 36, position: "relative", overflow: "hidden", height: "100%" }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${d.color}, transparent)` }} />
                  <d.icon size={28} style={{ color: d.color, marginBottom: 20 }} />
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 20, marginBottom: 12 }}>{d.title}</h3>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.42)", lineHeight: 1.7 }}>{d.desc}</p>
                </div>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section id="contacto" style={{ padding: "120px 28px", position: "relative", overflow: "hidden", textAlign: "center" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(0,212,255,0.05) 0%, transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(0,255,148,0.03) 0%, transparent 60%)", pointerEvents: "none" }} />
        <RevealCard>
          <div style={{ position: "relative", maxWidth: 700, margin: "0 auto" }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#00d4ff", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 24 }}>¿Listo para empezar?</div>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(38px, 7vw, 72px)", lineHeight: 1, marginBottom: 24 }}>
              Agenda tu diagnóstico<br />
              <span style={{ background: "linear-gradient(90deg, #00d4ff, #00ff94)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>hoy mismo</span>
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.4)", fontSize: 18, marginBottom: 52 }}>
              Respuesta rápida por WhatsApp. Sin compromiso, sin costos ocultos.
            </p>
            <a href={WA("Hola Diddys Motors, quiero agendar un diagnóstico")} target="_blank" className="glow-btn"
              style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "linear-gradient(135deg, #00d4ff, #00ff94)", color: "#000", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, padding: "20px 52px", borderRadius: 18, boxShadow: "0 12px 48px rgba(0,212,255,0.3)" }}>
              <Phone size={22} /> Escribir por WhatsApp
            </a>
            <div style={{ marginTop: 48, display: "flex", gap: 32, justifyContent: "center", flexWrap: "wrap" }}>
              {["Calle Ficticia 123, Zona Sur", "La Paz, Bolivia"].map((t, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.3)" }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: i === 0 ? "#00d4ff" : "#00ff94" }} />
                  {t}
                </div>
              ))}
            </div>
          </div>
        </RevealCard>
      </section>

      {/* ─── REDES SOCIALES ─── */}
      <section id="redes" style={{ padding: "80px 28px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <RevealCard>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#00d4ff", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase" as const, marginBottom: 14 }}>Síguenos</div>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(28px, 4vw, 44px)" }}>Encuéntranos en redes</h2>
            </div>
          </RevealCard>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20, marginBottom: 40 }}>

            {/* Facebook */}
            <RevealCard delay={0}>
              <a href="https://www.facebook.com/profile.php?id=61576879672290" target="_blank"
                style={{ display: "block", background: "rgba(24,119,242,0.06)", border: "1px solid rgba(24,119,242,0.25)", borderRadius: 20, padding: 28, textAlign: "center", transition: "all 0.3s", cursor: "pointer" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(24,119,242,0.12)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(24,119,242,0.06)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}>
                {/* Facebook icon SVG */}
                <div style={{ width: 52, height: 52, borderRadius: 14, background: "#1877f2", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="white"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Facebook</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.4)" }}>Diddys Motors</div>
              </a>
            </RevealCard>

            {/* TikTok */}
            <RevealCard delay={100}>
              <a href="https://www.tiktok.com/@diddys.motors" target="_blank"
                style={{ display: "block", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 20, padding: 28, textAlign: "center", transition: "all 0.3s", cursor: "pointer" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.03)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: "#000", border: "1px solid rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="white"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.75a4.85 4.85 0 01-1.01-.06z"/></svg>
                </div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, marginBottom: 4 }}>TikTok</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.4)" }}>@diddys.motors</div>
              </a>
            </RevealCard>

            {/* Instagram */}
            <RevealCard delay={200}>
              <a href="https://www.instagram.com/diddys_motors" target="_blank"
                style={{ display: "block", background: "rgba(225,48,108,0.06)", border: "1px solid rgba(225,48,108,0.25)", borderRadius: 20, padding: 28, textAlign: "center", transition: "all 0.3s", cursor: "pointer" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(225,48,108,0.12)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(225,48,108,0.06)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="white"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Instagram</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.4)" }}>@diddys_motors</div>
              </a>
            </RevealCard>

            {/* Email */}
            <RevealCard delay={300}>
              <a href="mailto:diddismotors@gmail.com"
                style={{ display: "block", background: "rgba(0,212,255,0.06)", border: "1px solid rgba(0,212,255,0.2)", borderRadius: 20, padding: 28, textAlign: "center", transition: "all 0.3s", cursor: "pointer" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(0,212,255,0.12)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(0,212,255,0.06)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: "linear-gradient(135deg, #00d4ff, #00ff94)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="black"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                </div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Correo</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.4)" }}>diddismotors@gmail.com</div>
              </a>
            </RevealCard>

          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
{/* ─── FOOTER ─── */}
<footer style={{ borderTop: "1px solid rgba(255,255,255,0.04)", padding: "32px 28px" }}>
  <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
    <Image src="/didi.png" alt="Diddys Motors" width={90} height={32} style={{ height: 30, width: "auto", opacity: 0.4, objectFit: "contain" }} />
    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.2)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
      © 2026 · Especialistas en Movilidad Eléctrica · La Paz, Bolivia
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#00ff94", animation: "pulse-ring 2s ease-out infinite" }} />
      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.3)" }}>En línea</span>
    </div>
  </div>

  <div style={{ borderTop: "1px solid rgba(255,255,255,0.03)", marginTop: 24, paddingTop: 20, display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
    <Image src="/mario.png" alt="Claude" width={28} height={28} style={{ width: 28, height: 28, objectFit: "contain", opacity: 0.6, borderRadius: 6 }} />
    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.25)", letterSpacing: "0.08em" }}>
      Desarrollado por <span style={{ color: "rgba(255,255,255,0.45)" }}>Mario David Paucara Cartagena</span> · Tecnico Superior en Sistemas Informaticos
    </span>
  </div>
</footer>
    </div>
  );
}