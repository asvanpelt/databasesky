// Consultas · Step 1 — Carga seed data
function ConsStep1(){
  return (
    <>
      <h1 className="step-title">Primero, <span style={{color:"var(--coral-deep)"}}>llena</span> la base con datos.</h1>
      <p className="step-lede">
        Una tabla vacía no tiene mucho que consultar. Vamos a cargar datos de ejemplo en tu base{" "}
        <span className="mono">colegio.sqlite</span>: 1 colegio, 5 docentes, 10 padres/alumnos, 5 grupos,
        5 comunicados, 5 eventos, 5 materias, 15 asistencias, 12 calificaciones y más.
      </p>

      <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
        <div style={{flex:"1 1 360px"}}>
          <div className="dl-card">
            <div className="file-ico" style={{background:"var(--coral)"}}>seed</div>
            <div className="meta">
              <div className="name">seed-colegio.sql</div>
              <div className="desc">Datos listos para insertar</div>
            </div>
            <a href="assets/seed-colegio.sql" download className="btn primary"
              style={{padding:"10px 16px", fontSize:14, textDecoration:"none"}}>
              ⬇ Descargar
            </a>
          </div>

          <div className="callout" style={{marginTop: 14}}>
            <span className="ico" style={{background:"var(--mint)"}}>📋</span>
            <div>
              <b>En DB Browser:</b>
              <ol style={{margin:"8px 0 0 18px", padding:0, lineHeight:1.7, fontSize:14}}>
                <li>Abre tu archivo <span className="mono">colegio.sqlite</span>.</li>
                <li>Pestaña <b>Execute SQL</b>.</li>
                <li>Pega el contenido de <span className="mono">seed-colegio.sql</span>.</li>
                <li>▶ Run. Ctrl+S para guardar.</li>
                <li><b>Browse Data</b> → elige una tabla → ¡ya hay filas! 🎉</li>
              </ol>
            </div>
          </div>
        </div>

        <div style={{flex:"1 1 360px"}}>
          <div style={{fontWeight: 700, marginBottom: 8, fontSize: 14}}>Vista previa de lo que vas a cargar</div>
          <div className="row" style={{gap: 10, flexWrap:"wrap"}}>
            <PreviewMini title="suscriptores" cls="sky" rows={[
              ["1","Lucía Pérez","alumno"],
              ["2","Mateo Gómez","alumno"],
              ["3","Sofía Ramírez","alumno"],
              ["6","Carmen Pérez","padre"],
            ]} headers={["id","nombre","tipo"]} extra={6}/>
            <PreviewMini title="grupos" cls="mint" rows={[
              ["1","3ro A","curso"],
              ["2","3ro B","curso"],
              ["3","4to A","curso"],
              ["4","Fútbol","deporte"],
            ]} headers={["id","nombre","tipo"]} extra={1}/>
            <PreviewMini title="calificaciones" cls="sun" rows={[
              ["1","Mate","Práctica 1","8.5"],
              ["1","Mate","Examen 1","7.0"],
              ["2","Mate","Práctica 1","9.5"],
              ["3","Mate","Examen 1","4.0"],
            ]} headers={["alumno","materia","eval","nota"]} extra={8}/>
            <PreviewMini title="comunicados" cls="lav" rows={[
              ["1","Reunión 3ro A","publicado"],
              ["2","Feriado","publicado"],
              ["3","Examen Mate","publicado"],
            ]} headers={["id","titulo","estado"]} extra={2}/>
          </div>
        </div>
      </div>

      <div className="callout" style={{marginTop: 20, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
        <span className="ico">⚠</span>
        <div>
          ¿No tomaste el Curso 03? Necesitas crear primero las tablas con el archivo{" "}
          <a href="assets/schema-colegio.sql" download style={{color:"var(--coral-deep)", fontWeight:700}}>schema-colegio.sql</a>{" "}
          antes de correr el seed.
        </div>
      </div>
    </>
  );
}

function PreviewMini({ title, cls, rows, headers, extra }){
  return (
    <div className="mini-table" style={{flex:"1 1 220px", fontSize:11}}>
      <div className={`cap ${cls}`} style={{fontSize:12}}>📄 {title}</div>
      <table>
        <thead>
          <tr>{headers.map(h => <th key={h} style={{fontSize:9, padding:"4px 8px"}}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => <td key={j} style={{padding:"3px 8px"}}>{c}</td>)}
            </tr>
          ))}
          {extra > 0 && (
            <tr><td colSpan={headers.length} style={{textAlign:"center", padding:"3px 8px", color:"var(--ink-soft)", fontStyle:"italic"}}>+{extra} filas más…</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
window.ConsStep1 = ConsStep1;
