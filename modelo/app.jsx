// Curso 03 — Modela una app de colegio
const { useState, useEffect, useMemo } = React;

const STEPS = [
  { id: 1, title: "El proyecto: una app para el colegio",     Comp: () => window.ModeloStep1() },
  { id: 2, title: "Conoce DB Browser for SQLite",              Comp: () => window.ModeloStep2() },
  { id: 3, title: "Entidades del colegio",                     Comp: () => window.ModeloStep3() },
  { id: 4, title: "El diagrama de tablas",                     Comp: () => window.ModeloStep4() },
  { id: 5, title: "Tu primer CREATE TABLE",                    Comp: () => window.ModeloStep5() },
  { id: 6, title: "Modo gráfico de DB Browser",                Comp: () => window.ModeloStepGUI() },
  { id: 7, title: "Constraints: NOT NULL, UNIQUE, CHECK",      Comp: () => window.ModeloStep6() },
  { id: 8, title: "Relaciones N:N (tablas de unión)",          Comp: () => window.ModeloStep7() },
  { id: 9, title: "Descarga y ejecuta tu base",                Comp: () => window.ModeloStep8() },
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
          <div className="logo-mark" style={{background:"var(--lav)"}}><div className="stack" /></div>
          <span>Aventura SQL</span>
        </a>
        <div className="hero-pill" style={{marginLeft: 8}}>Curso 03 · Modelo</div>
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
        <div className="step-tag" style={{background:"var(--lav)"}}>
          <span className="n">{i + 1}</span>
          Paso {i + 1} · {step.title}
        </div>
        <Body />

        <div className="foot">
          <button className="btn" disabled={i === 0} onClick={() => setI(i - 1)}>
            ← Atrás
          </button>
          <div className="muted" style={{fontSize:13}}>
            Usa <span className="mono">←</span> y <span className="mono">→</span> para navegar
          </div>
          {i === STEPS.length - 1 ? (
            <a href="consultas-colegio.html" className="btn primary" style={{textDecoration:"none"}}>
              Ir al Curso 04 →
            </a>
          ) : (
            <button className="btn primary" onClick={() => setI(i + 1)}>
              Siguiente paso →
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
