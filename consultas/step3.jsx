// Consultas · Step 3 — JOIN doble: comunicados con autor y grupos
function ConsStep3(){
  const sql = `SELECT
  c.id,
  c.titulo,
  u.nombre              AS autor,
  GROUP_CONCAT(g.nombre, ', ') AS destinatarios,
  c.publicado_en
FROM comunicados c
JOIN usuarios u                  ON u.id = c.autor_id
JOIN comunicado_destinatarios cd ON cd.comunicado_id = c.id
JOIN grupos g                    ON g.id = cd.grupo_id
WHERE c.estado = 'publicado'
GROUP BY c.id
ORDER BY c.publicado_en DESC;`;

  const rows = [
    { id:4, titulo:"Salida al museo",         autor:"Carla Pérez",  destinatarios:"3ro A",            publicado_en:"2026-05-25" },
    { id:3, titulo:"Examen de Matemática",    autor:"Beto Rojas",   destinatarios:"3ro A, 3ro B",     publicado_en:"2026-05-24" },
    { id:2, titulo:"Suspensión de clases",    autor:"Ana Mendoza",  destinatarios:"3ro A, 3ro B, 4to A", publicado_en:"2026-05-22" },
    { id:1, titulo:"Reunión de padres 3ro A", autor:"Ana Mendoza",  destinatarios:"3ro A",            publicado_en:"2026-05-20" },
  ];

  return (
    <>
      <h1 className="step-title">Comunicados con <span style={{color:"var(--lav-deep)"}}>autor</span> y <span style={{color:"var(--mint-deep)"}}>destinatarios</span>.</h1>
      <p className="step-lede">
        Pantalla de admin: ¿qué comunicado se envió, quién lo escribió y a qué grupos? Pasa por <b>4 tablas</b>{" "}
        y junta los grupos destinatarios en una sola celda con <span className="mono">GROUP_CONCAT</span>.
      </p>

      <div className="code-lined" style={{marginBottom: 18}}>
        <div className="header">
          <div className="dots"><span></span><span></span><span></span></div>
          <span className="mono">comunicados-pro.sql</span>
        </div>
        <pre><SqlHighlight code={sql} /></pre>
      </div>

      <ResultTable
        cols={["id","titulo","autor","destinatarios","publicado_en"]}
        rows={rows}
        caption="comunicados publicados"
      />

      <div className="row" style={{marginTop: 22, gap: 18}}>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--mint)"}}>🔤</span>
          <div>
            <b>GROUP_CONCAT(col, ', ')</b> es un truco precioso: junta todos los valores de una columna en un solo texto separado por coma. Útil cuando "muchos" se vuelven uno.
          </div>
        </div>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--lav)"}}>📑</span>
          <div>
            <b>GROUP BY c.id</b> hace falta: como hay múltiples grupos destinatarios por comunicado, sin GROUP BY tendrías una fila repetida por cada destinatario.
          </div>
        </div>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--sun)"}}>🕒</span>
          <div>
            <b>ORDER BY ... DESC</b> ordena del más reciente al más antiguo — exactamente como aparecerían en la app.
          </div>
        </div>
      </div>
    </>
  );
}
window.ConsStep3 = ConsStep3;
