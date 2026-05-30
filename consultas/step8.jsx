// Consultas · Step 8 — Reto final: 5 preguntas reales
function ConsStep8(){
  const QUIZ = [
    {
      q: "Lista los eventos del calendario que ocurren después de hoy, ordenados por fecha.",
      hint: "Tabla: eventos. Filtro: fecha > today. Orden: por fecha ascendente.",
      options: [
        `SELECT * FROM eventos WHERE fecha > date('now') ORDER BY fecha;`,
        `SELECT * FROM eventos WHERE fecha < date('now');`,
        `SELECT * FROM eventos GROUP BY fecha;`,
        `SELECT eventos.titulo FROM eventos JOIN colegios;`,
      ],
      correct: 0,
      why: "date('now') es la fecha de hoy en SQLite. Usamos > para futuros y ORDER BY fecha (asc por defecto)."
    },
    {
      q: "¿Cuántos comunicados ha publicado cada docente?",
      hint: "Cuenta por autor. JOIN usuarios. GROUP BY autor.",
      options: [
        `SELECT u.nombre, COUNT(*) FROM comunicados c JOIN usuarios u ON u.id = c.autor_id GROUP BY u.id;`,
        `SELECT COUNT(*) FROM comunicados;`,
        `SELECT u.nombre FROM usuarios u WHERE u.rol = 'docente';`,
        `SELECT * FROM comunicados ORDER BY autor_id;`,
      ],
      correct: 0,
      why: "Hacemos JOIN para traer el nombre, GROUP BY u.id para contar por cada docente."
    },
    {
      q: "Comunicados publicados que NINGÚN padre ha leído todavía.",
      hint: "LEFT JOIN con lecturas_comunicado, después WHERE el lado derecho IS NULL.",
      options: [
        `SELECT c.titulo FROM comunicados c WHERE c.estado = 'publicado';`,
        `SELECT c.titulo FROM comunicados c LEFT JOIN lecturas_comunicado l ON l.comunicado_id = c.id WHERE c.estado = 'publicado' AND l.suscriptor_id IS NULL;`,
        `SELECT c.titulo FROM comunicados c JOIN lecturas_comunicado l ON l.comunicado_id = c.id;`,
        `SELECT * FROM lecturas_comunicado WHERE leido_en IS NULL;`,
      ],
      correct: 1,
      why: "El truco LEFT JOIN + IS NULL es el patrón clásico para 'lo que NO tiene match'."
    },
    {
      q: "Promedio de notas por materia, pero solo si la materia tiene 3+ evaluaciones.",
      hint: "GROUP BY materia. AVG(nota). HAVING COUNT(*) >= 3.",
      options: [
        `SELECT m.nombre, AVG(c.nota) FROM calificaciones c JOIN materias m ON m.id = c.materia_id WHERE COUNT(*) >= 3 GROUP BY m.id;`,
        `SELECT m.nombre, AVG(c.nota) FROM calificaciones c JOIN materias m ON m.id = c.materia_id GROUP BY m.id HAVING COUNT(*) >= 3;`,
        `SELECT AVG(nota) FROM calificaciones LIMIT 3;`,
        `SELECT m.nombre, COUNT(*) FROM materias m WHERE m.evaluaciones >= 3;`,
      ],
      correct: 1,
      why: "WHERE no puede usar COUNT() — para filtrar grupos se usa HAVING. La opción A da error."
    },
    {
      q: "Total de asistencias 'ausentes' por alumno, mostrando solo los que tienen 2 o más.",
      hint: "WHERE estado='ausente'. GROUP BY alumno. HAVING COUNT >= 2.",
      options: [
        `SELECT s.nombre, COUNT(*) AS faltas FROM asistencias a JOIN suscriptores s ON s.id = a.alumno_id WHERE a.estado = 'ausente' GROUP BY s.id HAVING COUNT(*) >= 2;`,
        `SELECT * FROM asistencias WHERE estado = 'ausente' AND COUNT >= 2;`,
        `SELECT s.nombre FROM suscriptores s WHERE s.tipo = 'alumno' AND COUNT(asistencias) >= 2;`,
        `SELECT a.alumno_id, COUNT(*) FROM asistencias a GROUP BY a.alumno_id HAVING a.estado = 'ausente';`,
      ],
      correct: 0,
      why: "WHERE filtra filas (solo ausentes), GROUP BY agrupa por alumno, HAVING filtra grupos (>= 2 ausencias)."
    },
  ];

  const [picks, setPicks] = React.useState({});
  const [revealed, setRevealed] = React.useState({});

  const pick = (qi, oi) => {
    setPicks(p => ({ ...p, [qi]: oi }));
    setRevealed(r => ({ ...r, [qi]: true }));
  };
  const reset = () => { setPicks({}); setRevealed({}); };

  const total = QUIZ.length;
  const correct = QUIZ.reduce((acc, q, i) => acc + (picks[i] === q.correct ? 1 : 0), 0);
  const done = Object.keys(revealed).length === total;

  return (
    <>
      <h1 className="step-title">🏁 Reto final: <span style={{color:"var(--coral-deep)"}}>5 preguntas reales</span>.</h1>
      <p className="step-lede">
        Para cada situación, ¿cuál es la consulta correcta? Hay una sola respuesta buena por pregunta.
        Al terminar verás tu puntaje y la explicación.
      </p>

      <div className="col">
        {QUIZ.map((q, qi) => {
          const userPick = picks[qi];
          const isCorrect = userPick === q.correct;
          const isRevealed = revealed[qi];
          return (
            <div key={qi} className="card" style={{padding: 18, boxShadow: "var(--shadow)", background:"#fffdf3"}}>
              <div style={{display:"flex", alignItems:"center", gap: 10, marginBottom: 10}}>
                <div style={{
                  width: 32, height: 32, borderRadius: "50%",
                  background: isRevealed ? (isCorrect ? "var(--mint)" : "var(--coral)") : "var(--lav)",
                  border: "3px solid var(--line)",
                  display: "grid", placeItems: "center",
                  fontWeight: 700, fontSize: 14,
                  flex: "0 0 auto"
                }}>{isRevealed ? (isCorrect ? "✓" : "✗") : (qi + 1)}</div>
                <div style={{fontWeight: 600, fontSize: 16, flex: 1}}>{q.q}</div>
              </div>

              <div className="col" style={{gap: 8}}>
                {q.options.map((opt, oi) => {
                  const picked = userPick === oi;
                  const isRight = oi === q.correct;
                  const showColor = isRevealed && (picked || isRight);
                  return (
                    <button key={oi}
                      onClick={() => !isRevealed && pick(qi, oi)}
                      disabled={isRevealed}
                      style={{
                        textAlign: "left",
                        padding: "10px 14px",
                        background: showColor
                          ? (isRight ? "#e0f7ec" : (picked ? "#ffe1db" : "white"))
                          : "white",
                        border: "2.5px solid " + (showColor
                          ? (isRight ? "var(--mint-deep)" : (picked ? "var(--coral-deep)" : "var(--line)"))
                          : "var(--line)"),
                        borderRadius: 10,
                        fontFamily: "var(--mono)",
                        fontSize: 12,
                        cursor: isRevealed ? "default" : "pointer",
                        boxShadow: "2px 2px 0 var(--line)",
                        whiteSpace: "pre-wrap",
                        lineHeight: 1.5,
                      }}
                    >
                      {String.fromCharCode(65 + oi)}.  {opt}
                    </button>
                  );
                })}
              </div>

              {!isRevealed && (
                <div className="muted" style={{fontSize: 12, marginTop: 8, fontStyle: "italic"}}>
                  💡 {q.hint}
                </div>
              )}
              {isRevealed && (
                <div className="reveal callout" style={{
                  marginTop: 12,
                  background: isCorrect ? "#e0f7ec" : "#ffe1db",
                  borderColor: isCorrect ? "var(--mint-deep)" : "var(--coral-deep)",
                }}>
                  <span className="ico" style={{background: isCorrect ? "var(--mint)" : "var(--coral)"}}>
                    {isCorrect ? "✓" : "✗"}
                  </span>
                  <div>
                    <b>{isCorrect ? "¡Correcto!" : `Era la opción ${String.fromCharCode(65 + q.correct)}.`}</b>
                    <div style={{marginTop: 4, fontSize: 14}}>{q.why}</div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {done && (
        <div className="reveal callout" style={{marginTop: 22, padding: 18, background: correct === total ? "var(--mint)" : "var(--sun)", borderColor: "var(--line)", borderStyle: "solid"}}>
          <span className="ico" style={{background: "white"}}>{correct === total ? "🏆" : "🎓"}</span>
          <div style={{flex: 1}}>
            <div style={{fontSize: 22, fontWeight: 700}}>
              Puntaje: {correct} / {total}
            </div>
            <div style={{fontSize: 15, marginTop: 6}}>
              {correct === total && "¡Perfecto! Ya piensas como un diseñador de bases de datos. 🚀"}
              {correct >= 3 && correct < total && "¡Muy bien! Revisa las explicaciones de las que fallaste y vuelve a intentar."}
              {correct < 3 && "Repasa los pasos 2 a 6 y vuelve. ¡Es un proceso, no una carrera!"}
            </div>
            <button className="btn" onClick={reset} style={{marginTop: 12, padding:"8px 16px"}}>↺ Reintentar</button>
          </div>
        </div>
      )}

      <div className="callout" style={{marginTop: 22, background:"#ede2ff", borderColor:"var(--lav-deep)"}}>
        <span className="ico" style={{background:"var(--lav)"}}>🎓</span>
        <div>
          <b>Terminaste la Aventura SQL.</b> Recorriste: conceptos básicos, taller en papel, modelado real
          de una app de colegio y consultas profesionales. Lo siguiente: tomar tu propio problema y modelarlo.
          ¡Aplica lo aprendido en algo que te importe!
        </div>
      </div>
    </>
  );
}
window.ConsStep8 = ConsStep8;
