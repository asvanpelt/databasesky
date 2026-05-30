// Consultas · Step 6 — GROUP BY + HAVING
function ConsStep6(){
  const [tab, setTab] = React.useState("groupby");

  return (
    <>
      <h1 className="step-title"><span style={{color:"var(--lav-deep)"}}>GROUP BY</span>: agrupa, no solo cuentes.</h1>
      <p className="step-lede">
        Hasta ahora <span className="mono">COUNT/AVG</span> devolvían UNA fila. Con <b>GROUP BY</b> podemos pedir
        una fila por <i>cada categoría</i>: promedio <b>por materia</b>, conteo <b>por curso</b>, suma <b>por mes</b>.
        Y con <b>HAVING</b> filtramos esas filas agrupadas.
      </p>

      <div className="row" style={{gap: 8, marginBottom: 18}}>
        {[
          ["groupby", "GROUP BY"],
          ["having",  "HAVING"],
          ["combine", "Caso real"],
        ].map(([k,l]) => (
          <button key={k} className="btn"
            onClick={() => setTab(k)}
            style={{
              background: tab === k ? "var(--lav)" : "white",
              padding:"8px 14px", fontSize:14
            }}
          >{l}</button>
        ))}
      </div>

      {tab === "groupby" && (
        <div className="reveal">
          <div className="callout" style={{background:"white", marginBottom: 14}}>
            <span className="ico" style={{background:"var(--lav)"}}>📦</span>
            <div>
              <b>Promedio por materia</b>: "para cada materia, calcula el promedio de notas".
            </div>
          </div>
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">promedio-por-materia.sql</span></div>
            <pre><SqlHighlight code={`SELECT
  m.nombre              AS materia,
  ROUND(AVG(c.nota), 2) AS promedio,
  COUNT(c.id)           AS num_evaluaciones
FROM calificaciones c
JOIN materias m ON m.id = c.materia_id
GROUP BY m.nombre
ORDER BY promedio DESC;`} /></pre>
          </div>
          <div style={{marginTop: 14}}>
            <ResultTable
              cols={["materia","promedio","num_evaluaciones"]}
              rows={[
                { materia:"Lengua",     promedio:8.17, num_evaluaciones:3 },
                { materia:"Matemática", promedio:7.43, num_evaluaciones:7 },
                { materia:"Ciencias",   promedio:6.50, num_evaluaciones:1 },
              ]}
              caption="promedio por materia"
            />
          </div>
        </div>
      )}

      {tab === "having" && (
        <div className="reveal">
          <div className="callout" style={{background:"white", marginBottom: 14}}>
            <span className="ico" style={{background:"var(--coral)"}}>🚨</span>
            <div>
              <b>Alumnos en riesgo</b>: promedio menor a 6. Aquí <span className="mono">HAVING</span>{" "}
              filtra <b>después</b> de agrupar — <span className="mono">WHERE</span> no funciona sobre agregados.
            </div>
          </div>
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">en-riesgo.sql</span></div>
            <pre><SqlHighlight code={`SELECT
  s.nombre              AS alumno,
  ROUND(AVG(c.nota), 2) AS promedio
FROM calificaciones c
JOIN suscriptores s ON s.id = c.alumno_id
GROUP BY s.id
HAVING AVG(c.nota) < 6
ORDER BY promedio ASC;`} /></pre>
          </div>
          <div style={{marginTop: 14}}>
            <ResultTable
              cols={["alumno","promedio"]}
              rows={[{ alumno:"Sofía Ramírez", promedio:5.67 }]}
              caption="alumnos en riesgo"
            />
          </div>
          <div className="callout" style={{marginTop: 14, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
            <span className="ico">⚠</span>
            <div>
              <b>WHERE vs HAVING:</b> WHERE filtra filas <i>antes</i> de agrupar (ej: solo calificaciones de este año).
              HAVING filtra <i>grupos</i> ya formados (ej: solo alumnos cuyo promedio &lt; 6). Pueden usarse juntos.
            </div>
          </div>
        </div>
      )}

      {tab === "combine" && (
        <div className="reveal">
          <div className="callout" style={{background:"white", marginBottom: 14}}>
            <span className="ico" style={{background:"var(--mint)"}}>🏆</span>
            <div>
              <b>Top 3 alumnos por curso</b>: combinamos JOINs, GROUP BY, agregación y orden — la consulta típica de un panel de dirección.
            </div>
          </div>
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">top-alumnos.sql</span></div>
            <pre><SqlHighlight code={`SELECT
  g.nombre                AS curso,
  s.nombre                AS alumno,
  ROUND(AVG(c.nota), 2)   AS promedio,
  COUNT(c.id)             AS evaluaciones
FROM calificaciones c
JOIN suscriptores s        ON s.id = c.alumno_id
JOIN suscriptores_grupos sg ON sg.suscriptor_id = s.id
JOIN grupos g              ON g.id = sg.grupo_id AND g.tipo = 'curso'
WHERE c.fecha >= '2026-01-01'
GROUP BY g.id, s.id
HAVING COUNT(c.id) >= 2
ORDER BY curso, promedio DESC;`} /></pre>
          </div>
          <div style={{marginTop: 14}}>
            <ResultTable
              cols={["curso","alumno","promedio","evaluaciones"]}
              rows={[
                { curso:"3ro A", alumno:"Mateo Gómez",   promedio:8.83, evaluaciones:3 },
                { curso:"3ro A", alumno:"Lucía Pérez",   promedio:7.75, evaluaciones:4 },
                { curso:"3ro A", alumno:"Sofía Ramírez", promedio:5.67, evaluaciones:3 },
              ]}
              caption="ranking por curso"
            />
          </div>
        </div>
      )}
    </>
  );
}
window.ConsStep6 = ConsStep6;
