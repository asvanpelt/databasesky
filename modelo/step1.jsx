// Modelo · Step 1 — El proyecto: una app para el colegio
function ModeloStep1(){
  const features = [
    { ico:"📢", cls:"lav",   title:"Comunicados", desc:"El colegio envía mensajes (con archivos, enlaces, formularios) a grupos de padres.",   tbl:["comunicados","grupos","lecturas"] },
    { ico:"📅", cls:"sky",   title:"Calendario",   desc:"Eventos, reuniones, exámenes y feriados todos en un solo lugar.",                    tbl:["eventos"] },
    { ico:"✅", cls:"mint",  title:"Asistencias",  desc:"Quién vino, quién faltó, quién llegó tarde, por materia y por día.",                  tbl:["asistencias","alumnos","materias"] },
    { ico:"📊", cls:"sun",   title:"Calificaciones",desc:"Notas por evaluación, por materia. Los padres ven cómo va su hijo.",                tbl:["calificaciones","alumnos","materias"] },
    { ico:"📸", cls:"coral", title:"Álbumes",      desc:"Fotos y videos del colegio organizados por evento o por grupo.",                     tbl:["albumes","fotos"] },
    { ico:"🍽️", cls:"rose",  title:"Cafetería",    desc:"El menú diario de la cafetería del colegio.",                                       tbl:["menu_cafeteria"] },
  ];

  return (
    <>
      <h1 className="step-title">Vamos a construir la base de datos de una <span style={{color:"var(--lav-deep)"}}>app de colegio</span>.</h1>
      <p className="step-lede">
        Como las apps que usan colegios reales (estilo <i>Eventifica</i>): los padres reciben comunicados,
        ven el menú del día, las notas y la asistencia de sus hijos. En este curso diseñaremos el esquema
        completo — todas las tablas y conexiones que necesita. En el <b>Curso 04</b> escribiremos las consultas reales.
      </p>

      <div className="row" style={{alignItems:"flex-start", gap: 22, marginBottom: 22}}>
        <div className="phone" aria-hidden="true">
          <div className="notch"></div>
          <div className="screen">
            <div style={{display:"flex", alignItems:"center", gap:8, marginBottom:10}}>
              <div style={{width:36, height:36, borderRadius:10, background:"var(--lav)", border:"2px solid var(--line)", display:"grid", placeItems:"center", fontWeight:700}}>H</div>
              <div>
                <div style={{fontWeight:700, fontSize:13}}>Colegio Heavens</div>
                <div style={{fontSize:11, color:"var(--ink-soft)"}}>Inicio</div>
              </div>
            </div>
            <div style={{
              background:"white", border:"2px solid var(--line)", borderRadius:10,
              padding:"8px 10px", marginBottom:8, boxShadow:"2px 2px 0 var(--line)"
            }}>
              <div style={{fontSize:10, color:"var(--coral-deep)", fontWeight:700}}>📢 COMUNICADO</div>
              <div style={{fontSize:12, fontWeight:600, marginTop:2}}>Reunión de padres 3ro A</div>
              <div style={{fontSize:10, color:"var(--ink-soft)"}}>Hace 1 hora</div>
            </div>
            <div style={{
              background:"white", border:"2px solid var(--line)", borderRadius:10,
              padding:"8px 10px", marginBottom:8, boxShadow:"2px 2px 0 var(--line)"
            }}>
              <div style={{fontSize:10, color:"var(--sky-deep)", fontWeight:700}}>📅 EVENTO</div>
              <div style={{fontSize:12, fontWeight:600, marginTop:2}}>Salida al museo · 06 jun</div>
            </div>
            <div style={{
              background:"var(--sun)", border:"2px solid var(--line)", borderRadius:10,
              padding:"8px 10px", marginBottom:8
            }}>
              <div style={{fontSize:10, fontWeight:700}}>🍽️ MENÚ DE HOY</div>
              <div style={{fontSize:12, fontWeight:600, marginTop:2}}>Pollo al horno</div>
            </div>
            <div style={{
              background:"white", border:"2px solid var(--line)", borderRadius:10,
              padding:"8px 10px"
            }}>
              <div style={{fontSize:10, color:"var(--mint-deep)", fontWeight:700}}>📊 NOTAS</div>
              <div style={{fontSize:12, fontWeight:600, marginTop:2}}>Matemática: 8.0 · Lengua: 9.0</div>
            </div>
          </div>
        </div>

        <div style={{flex:"1 1 360px", minWidth: 280}}>
          <div className="callout" style={{background:"#ede2ff", borderColor:"var(--lav-deep)"}}>
            <span className="ico" style={{background:"var(--lav)"}}>🎯</span>
            <div>
              <b>Nuestra meta:</b> diseñar el <b>esquema</b> (las tablas, columnas, llaves y relaciones)
              que sostiene una app como ésta. Al terminar, tendrás un archivo <span className="mono">.sql</span>
              listo para abrir en <b>DB Browser for SQLite</b> y trabajar con datos reales.
            </div>
          </div>
          <div className="callout" style={{marginTop:14, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
            <span className="ico">📦</span>
            <div>
              <b>Lo que vamos a guardar:</b> colegios, usuarios admins, padres y alumnos (suscriptores),
              grupos (cursos/deportes), comunicados, lecturas, eventos, materias, asistencias, calificaciones,
              menú, álbumes y fotos. Suena mucho, pero lo vamos a ir armando paso a paso.
            </div>
          </div>
        </div>
      </div>

      <div style={{fontWeight:700, fontSize:16, marginBottom: 10}}>Funcionalidades principales</div>
      <div className="feature-grid">
        {features.map(f => (
          <div key={f.title} className={`feature-tile ${f.cls}`}>
            <div className="tile-ico">{f.ico}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
            <div className="involves">{f.tbl.map(t => <span key={t}>{t}</span>)}</div>
          </div>
        ))}
      </div>
    </>
  );
}
window.ModeloStep1 = ModeloStep1;
