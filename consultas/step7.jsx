// Consultas · Step 7 — Vistas: el dashboard del padre
function ConsStep7(){
  const sqlView = `-- Crear una vista que combina todo
CREATE VIEW boletin_alumno AS
SELECT
  s.id           AS alumno_id,
  s.nombre       AS alumno,
  m.nombre       AS materia,
  ROUND(AVG(c.nota), 2) AS promedio,
  COUNT(c.id)    AS evaluaciones
FROM calificaciones c
JOIN suscriptores s ON s.id = c.alumno_id
JOIN materias m     ON m.id = c.materia_id
GROUP BY s.id, m.id;`;

  const sqlUse = `-- Ahora consultarla es trivial
SELECT materia, promedio
FROM boletin_alumno
WHERE alumno = 'Lucía Pérez'
ORDER BY promedio DESC;`;

  return (
    <>
      <h1 className="step-title">Las <span style={{color:"var(--sky-deep)"}}>vistas</span> guardan tu consulta favorita.</h1>
      <p className="step-lede">
        Una <b>vista</b> (<span className="mono">VIEW</span>) es una consulta con nombre. Una vez creada, la usas
        como si fuera una tabla. Genial para consultas que repites mucho — como el boletín que ve el padre.
      </p>

      <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
        <div style={{flex:"1 1 320px"}}>
          <div style={{fontWeight:700, marginBottom:8, fontSize:14}}>1) Definir la vista</div>
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">create-view.sql</span></div>
            <pre><SqlHighlight code={sqlView} /></pre>
          </div>
        </div>

        <div style={{flex:"1 1 320px"}}>
          <div style={{fontWeight:700, marginBottom:8, fontSize:14}}>2) Usarla como tabla</div>
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">use-view.sql</span></div>
            <pre><SqlHighlight code={sqlUse} /></pre>
          </div>
          <div style={{marginTop: 14}}>
            <ResultTable
              cols={["materia","promedio"]}
              rows={[
                { materia:"Lengua",     promedio:9.0 },
                { materia:"Matemática", promedio:7.75 },
                { materia:"Ciencias",   promedio:6.5 },
              ]}
              caption="boletín de Lucía"
            />
          </div>
        </div>
      </div>

      <div className="row" style={{marginTop: 22, gap: 18}}>
        <div className="callout" style={{flex:"1 1 240px"}}>
          <span className="ico" style={{background:"var(--mint)"}}>♻️</span>
          <div><b>Reutilización:</b> la lógica del boletín vive en un solo lugar. Si cambia, cambias la vista — no 20 consultas dispersas en tu app.</div>
        </div>
        <div className="callout" style={{flex:"1 1 240px"}}>
          <span className="ico" style={{background:"var(--sky)"}}>🔒</span>
          <div><b>Permisos:</b> en sistemas grandes, puedes dar acceso solo a la vista y no a las tablas crudas. Privacidad por diseño.</div>
        </div>
        <div className="callout" style={{flex:"1 1 240px"}}>
          <span className="ico" style={{background:"var(--lav)"}}>⚡</span>
          <div><b>No es un cache:</b> cada vez que consultas la vista, SQLite ejecuta la query original. Si necesitas velocidad, usa una <i>materialized view</i> (en otros motores) o índices.</div>
        </div>
      </div>

      <div className="callout" style={{marginTop: 14}}>
        <span className="ico" style={{background:"var(--sun)"}}>💡</span>
        <div>
          <b>Más vistas útiles para esta app:</b>{" "}
          <span className="mono">resumen_asistencia_alumno</span>,{" "}
          <span className="mono">comunicados_no_leidos_padre</span>,{" "}
          <span className="mono">eventos_proximos</span>,{" "}
          <span className="mono">menu_semanal</span>. Cada pantalla de la app puede tener su propia vista.
        </div>
      </div>
    </>
  );
}
window.ConsStep7 = ConsStep7;
