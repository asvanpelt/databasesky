// Modelo · Step 3 — Entidades del colegio (juego de clasificar)
function ModeloStep3(){
  // each chip is a noun from the app context. The user decides if it's an entity (= a table)
  // or an attribute (just a column inside another entity).
  const ITEMS = [
    { id: "alumno",      label: "alumno",          truth: "entity",    why: "Hay muchos, cada uno con datos propios → tabla." },
    { id: "padre",       label: "padre",           truth: "entity",    why: "Igual: muchos, con sus propios datos. (Lo guardaremos junto a alumnos en 'suscriptores')." },
    { id: "nombre",      label: "nombre",          truth: "attr",      why: "Es una característica de una persona, va como columna." },
    { id: "curso",       label: "curso (3ro A)",   truth: "entity",    why: "Un grupo con identidad propia que reúne alumnos." },
    { id: "telefono",    label: "teléfono",        truth: "attr",      why: "Solo un dato del padre/usuario, columna." },
    { id: "comunicado",  label: "comunicado",      truth: "entity",    why: "Cada comunicado existe por sí solo, tiene autor, fecha, destinatarios." },
    { id: "titulo",      label: "título",          truth: "attr",      why: "Una característica del comunicado o del evento." },
    { id: "evento",      label: "evento",          truth: "entity",    why: "Cada evento del calendario es una fila." },
    { id: "asistencia",  label: "asistencia del día",truth: "entity",  why: "Es un registro por alumno-materia-día → necesita su propia tabla." },
    { id: "estado",      label: "estado (presente/ausente)", truth: "attr", why: "Una columna dentro de la tabla de asistencias." },
    { id: "menu",        label: "menú del día",    truth: "entity",    why: "Hay un menú por día — eso es una fila por fecha." },
    { id: "rol",         label: "rol del usuario", truth: "attr",      why: "Es una columna dentro de 'usuarios' (admin/docente/dirección)." },
  ];

  const [placed, setPlaced] = React.useState({}); // id -> 'entity' | 'attr'
  const [feedbackId, setFeedbackId] = React.useState(null);

  const reset = () => { setPlaced({}); setFeedbackId(null); };

  // drag-and-drop
  const onDragStart = (e, id) => e.dataTransfer.setData("text/plain", id);
  const onDrop = (target, e) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    if (!id) return;
    setPlaced(p => ({ ...p, [id]: target }));
    setFeedbackId(id);
  };
  const allow = (e) => e.preventDefault();

  const pool = ITEMS.filter(it => !placed[it.id]);
  const entityCol = ITEMS.filter(it => placed[it.id] === "entity");
  const attrCol = ITEMS.filter(it => placed[it.id] === "attr");

  const score = ITEMS.filter(it => placed[it.id] === it.truth).length;
  const total = ITEMS.length;
  const allPlaced = Object.keys(placed).length === total;

  const feedback = feedbackId ? ITEMS.find(i => i.id === feedbackId) : null;
  const isRight = feedback && placed[feedback.id] === feedback.truth;

  return (
    <>
      <h1 className="step-title">¿Esto es una <span style={{color:"var(--coral-deep)"}}>tabla</span> o solo un <span style={{color:"var(--sky-deep)"}}>dato</span>?</h1>
      <p className="step-lede">
        El primer paso del diseño es separar las <b>entidades</b> (cosas con identidad propia → tablas)
        de los <b>atributos</b> (características → columnas dentro de otra tabla).
        Arrastra cada palabra a la columna correcta.
      </p>

      <div className="sort-game">
        <div className="sort-col sort-pool">
          <h4>📦 Palabras del proyecto <span className="pill">arrastra ↓</span></h4>
          <div>
            {pool.map(it => (
              <span
                key={it.id}
                className="sort-chip"
                draggable
                onDragStart={e => onDragStart(e, it.id)}
              >⋮⋮ {it.label}</span>
            ))}
            {pool.length === 0 && <div className="muted" style={{fontSize:13}}>¡Todas colocadas! 🎉</div>}
          </div>
        </div>

        <div className="sort-col sort-target"
          onDragOver={allow} onDrop={e => onDrop("entity", e)}>
          <h4>🗂 Entidades (= tablas) <span className="pill" style={{background:"var(--mint)"}}>{entityCol.length}</span></h4>
          <div>
            {entityCol.map(it => (
              <span key={it.id}
                className={`sort-chip ${placed[it.id] === it.truth ? "correct" : "wrong"}`}
                draggable
                onDragStart={e => onDragStart(e, it.id)}
              >{placed[it.id] === it.truth ? "✓" : "✗"} {it.label}</span>
            ))}
          </div>
        </div>

        <div className="sort-col sort-target" style={{background:"#dff0ff"}}
          onDragOver={allow} onDrop={e => onDrop("attr", e)}>
          <h4>🏷 Atributos (= columnas) <span className="pill" style={{background:"var(--sky)"}}>{attrCol.length}</span></h4>
          <div>
            {attrCol.map(it => (
              <span key={it.id}
                className={`sort-chip ${placed[it.id] === it.truth ? "correct" : "wrong"}`}
                draggable
                onDragStart={e => onDragStart(e, it.id)}
              >{placed[it.id] === it.truth ? "✓" : "✗"} {it.label}</span>
            ))}
          </div>
        </div>

        <div className="sort-col" style={{background: allPlaced ? "var(--mint)" : "#fff5d6"}}>
          <h4>📊 Tu progreso <span className="pill">{score}/{total}</span></h4>
          {feedback && (
            <div className="reveal" key={feedback.id}>
              <div style={{fontWeight: 700, fontSize: 15, marginBottom: 4, color: isRight ? "var(--mint-deep)" : "var(--coral-deep)"}}>
                {isRight ? "✓ Correcto" : "✗ Ahí no era"}: <span className="mono">{feedback.label}</span>
              </div>
              <div style={{fontSize: 13, lineHeight: 1.5}}>{feedback.why}</div>
            </div>
          )}
          {allPlaced && (
            <div className="reveal" style={{marginTop: 14, padding: 10, background:"white", border:"2px solid var(--line)", borderRadius: 8}}>
              <b>Puntaje: {score}/{total}</b>
              <div style={{fontSize: 13, marginTop: 4}}>
                {score === total
                  ? "🏆 ¡Perfecto! Listo para el diagrama."
                  : "Casi. Mueve los que están en rojo a la otra columna."}
              </div>
              <button className="btn primary" onClick={reset} style={{marginTop: 10, padding:"6px 12px", fontSize:13}}>↺ Reintentar</button>
            </div>
          )}
        </div>
      </div>

      <div className="callout" style={{marginTop: 22}}>
        <span className="ico" style={{background:"var(--lav)"}}>🎯</span>
        <div>
          <b>La regla mental:</b> si puedes preguntar "¿cuántos hay?" o imaginar una lista con muchos elementos,
          probablemente es una <b>entidad</b> → tabla. Si responde a "¿qué información tiene esa cosa?", entonces
          es un <b>atributo</b> → columna.
        </div>
      </div>
    </>
  );
}
window.ModeloStep3 = ModeloStep3;
