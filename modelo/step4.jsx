// Modelo · Step 4 — Diagrama de tablas (ER)
function ModeloStep4(){
  // table positions in 940 x 540 canvas
  const TABLES = {
    colegios:      { x: 40,  y: 30,  cls:"sun",   title:"colegios",      cols: [["id","PK"],["nombre","NN"],["direccion"],["telefono"]] },
    usuarios:      { x: 40,  y: 220, cls:"lav",   title:"usuarios",      cols: [["id","PK"],["colegio_id","FK"],["nombre","NN"],["email","UN"],["rol","CK"]] },
    suscriptores:  { x: 40,  y: 410, cls:"sky",   title:"suscriptores",  cols: [["id","PK"],["colegio_id","FK"],["nombre","NN"],["tipo","CK"]] },

    grupos:        { x: 290, y: 30,  cls:"mint",  title:"grupos",        cols: [["id","PK"],["colegio_id","FK"],["nombre","NN"],["tipo","CK"]] },
    susc_grupos:   { x: 290, y: 220, cls:"rose",  title:"suscriptores_grupos", cols: [["suscriptor_id","FK"],["grupo_id","FK"]] },
    alumno_padres: { x: 290, y: 380, cls:"rose",  title:"alumno_padres", cols: [["alumno_id","FK"],["padre_id","FK"],["parentesco"]] },

    materias:      { x: 540, y: 30,  cls:"sky",   title:"materias",      cols: [["id","PK"],["nombre","NN"],["curso_id","FK"],["docente_id","FK"]] },
    asistencias:   { x: 540, y: 210, cls:"coral", title:"asistencias",   cols: [["id","PK"],["alumno_id","FK"],["materia_id","FK"],["fecha","NN"],["estado","CK"]] },
    calificaciones:{ x: 540, y: 410, cls:"sun",   title:"calificaciones",cols: [["id","PK"],["alumno_id","FK"],["materia_id","FK"],["nota","CK"]] },

    comunicados:   { x: 780, y: 30,  cls:"lav",   title:"comunicados",   cols: [["id","PK"],["autor_id","FK"],["titulo","NN"],["estado","CK"]] },
    comun_dest:    { x: 780, y: 200, cls:"rose",  title:"comunicado_destinatarios", cols: [["comunicado_id","FK"],["grupo_id","FK"]] },
    lecturas:      { x: 780, y: 340, cls:"rose",  title:"lecturas_comunicado", cols: [["comunicado_id","FK"],["suscriptor_id","FK"],["leido_en","NN"]] },

    eventos:       { x: 40,  y: 600, cls:"mint",  title:"eventos",       cols: [["id","PK"],["colegio_id","FK"],["titulo","NN"],["fecha","NN"]] },
    menu:          { x: 290, y: 580, cls:"sun",   title:"menu_cafeteria",cols: [["id","PK"],["fecha","NN"],["comida","NN"]] },
    albumes:       { x: 540, y: 580, cls:"sky",   title:"albumes",       cols: [["id","PK"],["titulo","NN"],["grupo_id","FK"]] },
    fotos:         { x: 780, y: 480, cls:"coral", title:"fotos",         cols: [["id","PK"],["album_id","FK"],["url"]] },
  };

  // FK relationships  [fromTable -> toTable]
  const REL = [
    ["usuarios","colegios"],
    ["suscriptores","colegios"],
    ["grupos","colegios"],
    ["susc_grupos","suscriptores"],
    ["susc_grupos","grupos"],
    ["alumno_padres","suscriptores"],
    ["materias","grupos"],
    ["materias","usuarios"],
    ["asistencias","suscriptores"],
    ["asistencias","materias"],
    ["calificaciones","suscriptores"],
    ["calificaciones","materias"],
    ["comunicados","usuarios"],
    ["comun_dest","comunicados"],
    ["comun_dest","grupos"],
    ["lecturas","comunicados"],
    ["lecturas","suscriptores"],
    ["eventos","colegios"],
    ["albumes","grupos"],
    ["fotos","albumes"],
  ];

  const [active, setActive] = React.useState(null);

  // path between two boxes (simple: side-to-side curve)
  const pathFor = (a, b) => {
    const ta = TABLES[a], tb = TABLES[b];
    const ax = ta.x + 160, ay = ta.y + 28;
    const bx = tb.x,        by = tb.y + 28;
    const mx = (ax + bx) / 2;
    return `M ${ax} ${ay} C ${mx} ${ay}, ${mx} ${by}, ${bx} ${by}`;
  };
  const isHi = (from, to) => active && (active === from || active === to);

  return (
    <>
      <h1 className="step-title">El <span style={{color:"var(--lav-deep)"}}>diagrama</span> completo del colegio.</h1>
      <p className="step-lede">
        Así se ven todas las tablas y cómo se conectan. Las líneas punteadas son llaves foráneas (FK).
        <b> Pasa el mouse</b> sobre cualquier tabla para resaltar sus conexiones.
      </p>

      <div className="er-stage">
        <div className="wrap" style={{minHeight: 740}}>
          <svg className="er-svg" viewBox="0 0 940 740" preserveAspectRatio="none">
            {REL.map(([a, b], i) => (
              <path key={i} d={pathFor(a, b)} className={isHi(a, b) ? "hi" : ""} />
            ))}
          </svg>

          {Object.entries(TABLES).map(([key, t]) => (
            <div
              key={key}
              className={`er-table ${t.cls} ${active === key ? "active" : ""}`}
              style={{ left: t.x, top: t.y }}
              onMouseEnter={() => setActive(key)}
              onMouseLeave={() => setActive(null)}
            >
              <div className="er-head">
                <span style={{fontSize: 14}}>📄</span>
                {t.title}
              </div>
              <ul>
                {t.cols.map(([n, kind]) => (
                  <li key={n}>
                    {n}
                    {kind === "PK" && <span className="tag pk">PK 🔑</span>}
                    {kind === "FK" && <span className="tag fk">FK →</span>}
                    {kind === "NN" && <span className="tag nn">NN</span>}
                    {kind === "UN" && <span className="tag un">UQ</span>}
                    {kind === "CK" && <span className="tag ck">CHK</span>}
                  </li>
                ))}
                {t.cols.length > 4 && <li className="muted" style={{fontSize:10}}>…y más</li>}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="er-legend">
        <span className="chip"><span className="sw" style={{background:"var(--sun)"}}></span>PK · llave primaria</span>
        <span className="chip"><span className="sw" style={{background:"var(--coral)"}}></span>FK · llave foránea</span>
        <span className="chip"><span className="sw" style={{background:"var(--mint)"}}></span>NN · NOT NULL</span>
        <span className="chip"><span className="sw" style={{background:"var(--sky)"}}></span>UQ · UNIQUE</span>
        <span className="chip"><span className="sw" style={{background:"var(--lav)"}}></span>CHK · CHECK</span>
        <span className="chip" style={{background:"#ffe1ec"}}>tablas rosa: <b>tablas de unión (N:N)</b></span>
      </div>

      <div className="row" style={{marginTop: 18, gap: 18}}>
        <div className="callout" style={{flex: "1 1 280px"}}>
          <span className="ico" style={{background:"var(--lav)"}}>🧱</span>
          <div>
            <b>Centro del diagrama:</b> <span className="mono">colegios</span>, <span className="mono">usuarios</span> y <span className="mono">suscriptores</span> son las tablas raíz — todas las demás dependen de ellas a través de FKs.
          </div>
        </div>
        <div className="callout" style={{flex: "1 1 280px", background:"#ffe1ec"}}>
          <span className="ico" style={{background:"var(--rose)"}}>🔗</span>
          <div>
            <b>Tablas N:N</b> (en rosa): <span className="mono">suscriptores_grupos</span>, <span className="mono">comunicado_destinatarios</span>, <span className="mono">alumno_padres</span> y <span className="mono">lecturas_comunicado</span>. Lo veremos en el Paso 7.
          </div>
        </div>
      </div>
    </>
  );
}
window.ModeloStep4 = ModeloStep4;
