// Curso 06 — Fundamentos de algoritmia
const { useState, useEffect, useMemo } = React;

const STEPS = [
  { id: 1, title: "¿Qué es un algoritmo?",            Comp: () => window.AlgoStep1() },
  { id: 2, title: "Pseudocódigo y diagramas",         Comp: () => window.AlgoStep2() },
  { id: 3, title: "Variables y tipos",                Comp: () => window.AlgoStep3() },
  { id: 4, title: "Condicionales: si... entonces",    Comp: () => window.AlgoStep4() },
  { id: 5, title: "Bucles: repetir hasta...",         Comp: () => window.AlgoStep5() },
  { id: 6, title: "Funciones: pasos con nombre",      Comp: () => window.AlgoStep6() },
  { id: 7, title: "Listas y arreglos",                Comp: () => window.AlgoStep7() },
  { id: 8, title: "Complejidad: rápido vs lento",     Comp: () => window.AlgoStep8() },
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
          <div className="logo-mark" style={{background:"var(--sun)"}}><div className="stack" /></div>
          <span>Aventura SQL</span>
        </a>
        <div className="hero-pill" style={{marginLeft:8, background:"var(--sun)"}}>Curso 06 · Algoritmia</div>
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
        <div className="step-tag" style={{background:"var(--sun)"}}>
          <span className="n">{i + 1}</span>
          Paso {i + 1} · {step.title}
        </div>
        <Body />

        <div className="foot">
          <button className="btn" disabled={i === 0} onClick={() => setI(i - 1)}>← Atrás</button>
          <div className="muted" style={{fontSize:13}}>← →</div>
          {i === STEPS.length - 1 ? (
            <a href="conecta-codigo.html" className="btn primary" style={{textDecoration:"none"}}>
              Ir al Curso 07 →
            </a>
          ) : (
            <button className="btn primary" onClick={() => setI(i + 1)}>Siguiente paso →</button>
          )}
        </div>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
