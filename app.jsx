// Main app shell — progress, navigation, step routing
const { useState, useEffect, useMemo } = React;

const STEPS = [
  { id: 1, title: "¿Qué es una base de datos?", Comp: () => window.Step1() },
  { id: 2, title: "Tablas: filas y columnas", Comp: () => window.Step2() },
  { id: 3, title: "Tipos de datos", Comp: () => window.Step3() },
  { id: 4, title: "La llave primaria 🔑", Comp: () => window.Step4() },
  { id: 5, title: "Tablas que se conectan", Comp: () => window.Step5() },
  { id: 6, title: "Ordenar la información", Comp: () => window.Step6() },
  { id: 7, title: "Las 4 acciones mágicas (CRUD)", Comp: () => window.Step7() },
  { id: 8, title: "SELECT: hacer preguntas", Comp: () => window.Step8() },
  { id: 9, title: "Insertar, cambiar y borrar", Comp: () => window.Step9() },
  { id: 10, title: "JOIN + Playground SQL", Comp: () => window.Step10() },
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
      if (e.target.tagName === "TEXTAREA" || e.target.tagName === "INPUT") return;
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
      <div className="bg-decor" />
      <header className="topbar">
        <div className="logo">
          <div className="logo-mark"><div className="stack" /></div>
          <span>Aventura SQL</span>
        </div>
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
        <div className="step-tag">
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
          <button
            className="btn primary"
            disabled={i === STEPS.length - 1}
            onClick={() => setI(i + 1)}
          >
            Siguiente paso →
          </button>
        </div>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
