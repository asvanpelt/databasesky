// Consultas · Step 4 — Boletín: notas de un alumno
function ConsStep4(){
  const [alumno, setAlumno] = React.useState("Lucía Pérez");

  const data = {
    "Lucía Pérez": [
      { materia:"Matemática", evaluacion:"Práctica 1", nota:8.5, fecha:"2026-04-10", docente:"Beto Rojas" },
      { materia:"Matemática", evaluacion:"Examen 1",   nota:7.0, fecha:"2026-04-25", docente:"Beto Rojas" },
      { materia:"Lengua",     evaluacion:"Lectura",    nota:9.0, fecha:"2026-04-12", docente:"Carla Pérez" },
      { materia:"Ciencias",   evaluacion:"Lab 1",      nota:6.5, fecha:"2026-04-15", docente:"Diego Salinas" },
    ],
    "Mateo Gómez": [
      { materia:"Matemática", evaluacion:"Práctica 1", nota:9.5, fecha:"2026-04-10", docente:"Beto Rojas" },
      { materia:"Matemática", evaluacion:"Examen 1",   nota:9.0, fecha:"2026-04-25", docente:"Beto Rojas" },
      { materia:"Lengua",     evaluacion:"Lectura",    nota:8.0, fecha:"2026-04-12", docente:"Carla Pérez" },
    ],
    "Sofía Ramírez": [
      { materia:"Matemática", evaluacion:"Práctica 1", nota:5.5, fecha:"2026-04-10", docente:"Beto Rojas" },
      { materia:"Matemática", evaluacion:"Examen 1",   nota:4.0, fecha:"2026-04-25", docente:"Beto Rojas" },
      { materia:"Lengua",     evaluacion:"Lectura",    nota:7.5, fecha:"2026-04-12", docente:"Carla Pérez" },
    ],
  };

  const sql = `SELECT
  m.nombre        AS materia,
  c.evaluacion,
  c.nota,
  c.fecha,
  u.nombre        AS docente
FROM calificaciones c
JOIN suscriptores  s ON s.id = c.alumno_id
JOIN materias      m ON m.id = c.materia_id
LEFT JOIN usuarios u ON u.id = m.docente_id
WHERE s.nombre = '${alumno}'
ORDER BY m.nombre, c.fecha;`;

  return (
    <>
      <h1 className="step-title">Boletín de un <span style={{color:"var(--sun-deep)"}}>alumno</span> (JOIN cuádruple).</h1>
      <p className="step-lede">
        Tenemos calificaciones, pero los IDs son números — necesitamos los nombres de la materia, del alumno
        y del docente. Cuatro JOINs hacen el truco. Nota el uso de <b>LEFT JOIN</b> para incluir filas
        aunque la materia no tenga docente asignado.
      </p>

      <div style={{marginBottom: 14}}>
        <span style={{fontWeight:600, marginRight:10, fontSize:14}}>Ver boletín de:</span>
        {Object.keys(data).map(a => (
          <button key={a} className="btn"
            onClick={() => setAlumno(a)}
            style={{
              background: alumno === a ? "var(--sun)" : "white",
              padding:"6px 12px", fontSize:13, marginRight: 6
            }}
          >{a}</button>
        ))}
      </div>

      <div className="code-lined" key={sql} style={{marginBottom: 18}}>
        <div className="header">
          <div className="dots"><span></span><span></span><span></span></div>
          <span className="mono">boletin.sql</span>
        </div>
        <pre><SqlHighlight code={sql} /></pre>
      </div>

      <ResultTable
        cols={["materia","evaluacion","nota","fecha","docente"]}
        rows={data[alumno]}
        caption={`boletín de ${alumno}`}
      />

      <div className="row" style={{marginTop: 22, gap: 18}}>
        <div className="callout" style={{flex:"1 1 240px"}}>
          <span className="ico" style={{background:"var(--lav)"}}>↔</span>
          <div><b>JOIN vs LEFT JOIN</b>: JOIN exige que exista el match; LEFT JOIN trae la fila igual y deja el lado derecho en NULL si falta.</div>
        </div>
        <div className="callout" style={{flex:"1 1 240px"}}>
          <span className="ico" style={{background:"var(--mint)"}}>🏷️</span>
          <div><b>AS</b> renombra columnas en el resultado. Cómodo cuando la columna se llama igual en varias tablas.</div>
        </div>
        <div className="callout" style={{flex:"1 1 240px"}}>
          <span className="ico" style={{background:"var(--coral)"}}>🎯</span>
          <div>Esta misma consulta es lo que la <b>app del padre</b> muestra al abrir el boletín de su hijo. ¡Es código real!</div>
        </div>
      </div>
    </>
  );
}
window.ConsStep4 = ConsStep4;
