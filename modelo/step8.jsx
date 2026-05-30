// Modelo · Step 8 — Descarga y ejecuta tu base
function ModeloStep8(){
  const [copied, setCopied] = React.useState(false);

  return (
    <>
      <h1 className="step-title">¡Listo! <span style={{color:"var(--mint-deep)"}}>Descarga</span> tu esquema y créalo.</h1>
      <p className="step-lede">
        Tienes el script SQL completo con las <b>15 tablas</b> y <b>4 índices</b>. Bájalo, ábrelo en DB Browser
        for SQLite y en 30 segundos vas a tener una base de datos real para el Curso 04.
      </p>

      <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
        <div style={{flex:"1 1 320px"}}>
          <div className="dl-card">
            <div className="file-ico">.sql</div>
            <div className="meta">
              <div className="name">schema-colegio.sql</div>
              <div className="desc">15 tablas · 4 índices · ~150 líneas</div>
            </div>
            <a href="assets/schema-colegio.sql" download className="btn primary"
              style={{padding:"10px 16px", fontSize:14, textDecoration:"none"}}>
              ⬇ Descargar
            </a>
          </div>

          <div className="dl-card" style={{marginTop: 14}}>
            <div className="file-ico" style={{background:"var(--coral)"}}>seed</div>
            <div className="meta">
              <div className="name">seed-colegio.sql</div>
              <div className="desc">Datos de ejemplo (opcional, para el Curso 04)</div>
            </div>
            <a href="assets/seed-colegio.sql" download className="btn"
              style={{padding:"10px 16px", fontSize:14, textDecoration:"none"}}>
              ⬇ Descargar
            </a>
          </div>
        </div>

        <div style={{flex:"1 1 320px"}}>
          <div className="callout">
            <span className="ico" style={{background:"var(--mint)"}}>📋</span>
            <div>
              <b>Pasos en DB Browser for SQLite:</b>
              <ol style={{margin: "10px 0 0 18px", padding: 0, lineHeight: 1.7, fontSize: 14}}>
                <li><b>New Database</b> → guarda como <span className="mono">colegio.sqlite</span>.</li>
                <li>Pestaña <b>Execute SQL</b>.</li>
                <li>Abre el <span className="mono">schema-colegio.sql</span> en un editor, copia todo y <b>pega</b>.</li>
                <li>Pulsa el botón ▶ (o F5).</li>
                <li><b>Write Changes</b> (Ctrl+S) para guardar el archivo.</li>
                <li>Cambia a <b>Database Structure</b> — deberías ver las 15 tablas.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      <div className="exec-zone" style={{marginTop: 18}}>
        <div><span className="prompt">DB Browser →</span> Execute SQL → ▶</div>
        <div className="out" style={{marginTop:6}}>
          ✓ Query executed successfully (1 row affected, took 12ms)<br/>
          ✓ Tables created: colegios, usuarios, suscriptores, grupos,<br/>
          &nbsp;&nbsp;suscriptores_grupos, alumno_padres, comunicados,<br/>
          &nbsp;&nbsp;comunicado_destinatarios, lecturas_comunicado,<br/>
          &nbsp;&nbsp;eventos, materias, asistencias, calificaciones,<br/>
          &nbsp;&nbsp;menu_cafeteria, albumes, fotos
        </div>
      </div>

      <div className="row" style={{marginTop: 22, gap: 18}}>
        <div className="callout" style={{flex:"1 1 280px", background:"#e0f7ec", borderColor:"var(--mint-deep)"}}>
          <span className="ico" style={{background:"var(--mint)"}}>🎓</span>
          <div>
            <b>Lo que aprendiste:</b> a tomar un producto real (una app de colegio) y modelarlo como
            entidades, atributos, llaves y constraints. ¡Esa es la habilidad de un diseñador de bases de datos!
          </div>
        </div>
        <div className="callout" style={{flex:"1 1 280px", background:"#ede2ff", borderColor:"var(--lav-deep)"}}>
          <span className="ico" style={{background:"var(--lav)"}}>🚀</span>
          <div>
            <b>Siguiente:</b> en el <b>Curso 04</b> cargarás datos de ejemplo y escribirás las consultas
            reales que la app necesita: lista de alumnos por curso, promedio de notas, asistencia, ranking…
          </div>
        </div>
      </div>

      <div style={{marginTop: 22, textAlign:"center"}}>
        <a href="consultas-colegio.html" className="btn primary"
          style={{textDecoration:"none", padding:"14px 28px", fontSize:16}}>
          Continuar al Curso 04 → Consulta como un pro
        </a>
      </div>
    </>
  );
}
window.ModeloStep8 = ModeloStep8;
