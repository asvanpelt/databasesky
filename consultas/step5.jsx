// Consultas · Step 5 — Agregaciones: COUNT, AVG, MIN, MAX, SUM
function ConsStep5(){
  const examples = [
    {
      id: "count_alumnos",
      lab: "¿Cuántos alumnos hay?",
      sql: `SELECT COUNT(*) AS total_alumnos
FROM suscriptores
WHERE tipo = 'alumno';`,
      result: { cols:["total_alumnos"], rows:[{ total_alumnos: 5 }] },
    },
    {
      id: "promedio_general",
      lab: "Promedio general de notas",
      sql: `SELECT
  ROUND(AVG(nota), 2) AS promedio,
  MIN(nota)           AS nota_minima,
  MAX(nota)           AS nota_maxima,
  COUNT(*)            AS total_evaluaciones
FROM calificaciones;`,
      result: { cols:["promedio","nota_minima","nota_maxima","total_evaluaciones"], rows:[{ promedio:7.50, nota_minima:4.0, nota_maxima:9.5, total_evaluaciones:12 }] },
    },
    {
      id: "asistencias_lucia",
      lab: "Asistencias de Lucía esta semana",
      sql: `SELECT
  SUM(CASE WHEN estado = 'presente'    THEN 1 ELSE 0 END) AS presentes,
  SUM(CASE WHEN estado = 'ausente'     THEN 1 ELSE 0 END) AS ausentes,
  SUM(CASE WHEN estado = 'tardanza'    THEN 1 ELSE 0 END) AS tardanzas,
  SUM(CASE WHEN estado = 'justificada' THEN 1 ELSE 0 END) AS justificadas
FROM asistencias a
JOIN suscriptores s ON s.id = a.alumno_id
WHERE s.nombre = 'Lucía Pérez';`,
      result: { cols:["presentes","ausentes","tardanzas","justificadas"], rows:[{ presentes:3, ausentes:1, tardanzas:1, justificadas:0 }] },
    },
    {
      id: "comunicados_leidos",
      lab: "% de lectura por comunicado",
      sql: `SELECT
  c.titulo,
  COUNT(l.suscriptor_id) AS leidos,
  (SELECT COUNT(*) FROM suscriptores WHERE tipo = 'padre') AS total_padres
FROM comunicados c
LEFT JOIN lecturas_comunicado l ON l.comunicado_id = c.id
WHERE c.estado = 'publicado'
GROUP BY c.id
ORDER BY leidos DESC;`,
      result: {
        cols:["titulo","leidos","total_padres"],
        rows:[
          { titulo:"Suspensión de clases", leidos:3, total_padres:5 },
          { titulo:"Reunión de padres 3ro A", leidos:1, total_padres:5 },
          { titulo:"Examen de Matemática", leidos:0, total_padres:5 },
          { titulo:"Salida al museo", leidos:1, total_padres:5 },
        ],
      },
    },
  ];

  const [idx, setIdx] = React.useState(0);
  const ex = examples[idx];

  return (
    <>
      <h1 className="step-title">Cuenta, promedia, encuentra <span style={{color:"var(--mint-deep)"}}>extremos</span>.</h1>
      <p className="step-lede">
        Las <b>funciones de agregación</b> resumen muchas filas en una sola: contar, sumar, promediar,
        encontrar el mínimo o el máximo. La sala del director vive de estos números.
      </p>

      <div className="dt-grid" style={{marginBottom: 18}}>
        {[
          { k:"COUNT(*)",  lab:"Cuántos hay",     cls:"sky" },
          { k:"AVG(col)",  lab:"Promedio",        cls:"mint" },
          { k:"SUM(col)",  lab:"Total sumado",    cls:"sun" },
          { k:"MIN/MAX",   lab:"Extremos",        cls:"coral" },
        ].map(c => (
          <div key={c.k} className={`dt-card ${c.cls}`}>
            <div style={{fontFamily:"var(--mono)", fontSize: 16, fontWeight: 700}}>{c.k}</div>
            <div style={{fontSize: 13, color:"var(--ink-soft)", marginTop:2}}>{c.lab}</div>
          </div>
        ))}
      </div>

      <div className="row" style={{gap:8, marginBottom: 14, flexWrap:"wrap"}}>
        {examples.map((e, i) => (
          <button key={e.id} className="btn"
            onClick={() => setIdx(i)}
            style={{
              background: idx === i ? "var(--mint)" : "white",
              padding:"8px 12px", fontSize: 13, textAlign:"left"
            }}
          >{i+1}. {e.lab}</button>
        ))}
      </div>

      <div className="code-lined" key={ex.id} style={{marginBottom: 14}}>
        <div className="header">
          <div className="dots"><span></span><span></span><span></span></div>
          <span className="mono">{ex.id}.sql</span>
        </div>
        <pre><SqlHighlight code={ex.sql} /></pre>
      </div>

      <ResultTable cols={ex.result.cols} rows={ex.result.rows} caption={ex.lab} />

      <div className="callout" style={{marginTop: 18, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
        <span className="ico">🪄</span>
        <div>
          <b>CASE WHEN ... THEN ... ELSE ... END</b> es como un "si/entonces" dentro de SQL.
          Combinado con <span className="mono">SUM</span>, te deja contar por categorías en una sola fila
          (presentes, ausentes, tardanzas… todo a la vez).
        </div>
      </div>
    </>
  );
}
window.ConsStep5 = ConsStep5;
