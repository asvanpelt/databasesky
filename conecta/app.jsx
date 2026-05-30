// Curso 07 — Conecta código con tu base
const { useState, useEffect, useMemo } = React;

const STEPS = [
  { id: 1, title: "¿Cómo habla un programa con una BD?",     Comp: () => window.CnxStep1() },
  { id: 2, title: "JavaScript + SQLite local",               Comp: () => window.CnxStep2() },
  { id: 3, title: "Python + SQLite",                         Comp: () => window.CnxStep3() },
  { id: 4, title: "JSON: el idioma del intercambio",         Comp: () => window.CnxStep4() },
  { id: 5, title: "JavaScript + Supabase",                   Comp: () => window.CnxStep5() },
  { id: 6, title: "Python + Supabase",                       Comp: () => window.CnxStep6() },
  { id: 7, title: "Errores comunes y buenas prácticas",      Comp: () => window.CnxStep7() },
  { id: 8, title: "Reto final + cuándo necesitas backend",   Comp: () => window.CnxStep8() },
];

function App(){
  const [i, setI] = useState(() => {
    const h = parseInt((location.hash || "").replace("#", ""), 10);
    return Number.isFinite(h) && h >= 1 && h <= STEPS.length ? h - 1 : 0;
  });

  useEffect(() => {
    location.hash = String(i + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [i]);

  useEffect(() => {
    const onKey = (e) => {
      if (["TEXTAREA","INPUT","SELECT"].includes(e.target.tagName)) return;
      if (e.key === "ArrowRight") setI(p => Math.min(STEPS.length - 1, p + 1));
      if (e.key === "ArrowLeft") setI(p => Math.max(0, p - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const step = STEPS[i];
  const Body = step.Comp;

  return (
    <div className="shell">
      <div className="bg-decor alt" />
      <header className="topbar">
        <a className="logo" href="index.html" style={{textDecoration:"none", color:"inherit"}}>
          <div className="logo-mark" style={{background:"var(--coral)"}}><div className="stack" /></div>
          <span>Aventura SQL</span>
        </a>
        <div className="hero-pill" style={{marginLeft:8, background:"var(--coral)"}}>Curso 07 · Código + BD</div>
        <div className="crumb">Paso {i + 1} de {STEPS.length}</div>
      </header>

      <div className="progress" role="tablist" aria-label="Progreso">
        {STEPS.map((s, idx) => (
          <button
            key={s.id}
            className={`dot ${idx < i ? "done" : ""} ${idx === i ? "current" : ""}`}
            onClick={() => setI(idx)}
            aria-label={`Ir al paso ${idx + 1}: ${s.title}`}
            title={`${idx + 1}. ${s.title}`}
          >
            <span className="num">{idx + 1}</span>
          </button>
        ))}
      </div>

      <main className="card" key={i}>
        <div className="step-tag" style={{background:"var(--coral)"}}>
          <span className="n">{i + 1}</span>
          Paso {i + 1} · {step.title}
        </div>
        <Body />

        <div className="foot">
          <button className="btn" disabled={i === 0} onClick={() => setI(i - 1)}>← Atrás</button>
          <div className="muted" style={{fontSize:13}}>← →</div>
          {i === STEPS.length - 1 ? (
            <a href="index.html" className="btn primary" style={{textDecoration:"none"}}>← Volver al inicio 🏁</a>
          ) : (
            <button className="btn primary" onClick={() => setI(i + 1)}>Siguiente paso →</button>
          )}
        </div>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
