// Modelo · Step 5 — Tu primer CREATE TABLE
function ModeloStep5(){
  const TABLES = [
    {
      name: "colegios", cls: "sun",
      sql: `CREATE TABLE colegios (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre          TEXT    NOT NULL,
  direccion       TEXT,
  telefono        TEXT,
  email_contacto  TEXT
);`,
      notes: [
        "INTEGER PRIMARY KEY AUTOINCREMENT: el id se asigna solo y crece con cada fila.",
        "TEXT NOT NULL: el nombre es obligatorio.",
        "direccion, telefono, email_contacto pueden quedar vacíos (NULL).",
      ],
    },
    {
      name: "usuarios", cls: "lav",
      sql: `CREATE TABLE usuarios (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  colegio_id      INTEGER NOT NULL,
  nombre          TEXT    NOT NULL,
  email           TEXT    NOT NULL UNIQUE,
  password_hash   TEXT    NOT NULL,
  rol             TEXT    NOT NULL CHECK (rol IN ('admin','docente','direccion')),
  FOREIGN KEY (colegio_id) REFERENCES colegios(id)
);`,
      notes: [
        "email UNIQUE: no se puede repetir entre usuarios.",
        "CHECK fuerza que el rol sea uno de tres valores válidos.",
        "FOREIGN KEY conecta este usuario a su colegio.",
      ],
    },
    {
      name: "suscriptores", cls: "sky",
      sql: `CREATE TABLE suscriptores (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  colegio_id      INTEGER NOT NULL,
  nombre          TEXT    NOT NULL,
  email           TEXT,
  telefono        TEXT,
  tipo            TEXT    NOT NULL CHECK (tipo IN ('alumno','padre')),
  fecha_alta      DATE    DEFAULT CURRENT_DATE,
  FOREIGN KEY (colegio_id) REFERENCES colegios(id)
);`,
      notes: [
        "tipo CHECK: solo 'alumno' o 'padre'. La app trata a ambos como suscriptores.",
        "DEFAULT CURRENT_DATE: si no pasamos fecha al insertar, usa la de hoy.",
      ],
    },
    {
      name: "grupos", cls: "mint",
      sql: `CREATE TABLE grupos (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  colegio_id      INTEGER NOT NULL,
  nombre          TEXT    NOT NULL,
  tipo            TEXT    CHECK (tipo IN ('curso','deporte','staff','otro'))
                          DEFAULT 'curso',
  FOREIGN KEY (colegio_id) REFERENCES colegios(id)
);`,
      notes: [
        "Cursos, deportes, staff: todo es un 'grupo'. Mismo tablero, diferente uso.",
        "DEFAULT 'curso' significa que si no pasamos tipo, será un curso.",
      ],
    },
  ];

  const [active, setActive] = React.useState(0);
  const t = TABLES[active];

  return (
    <>
      <h1 className="step-title">Tu primer <span style={{color:"var(--mint-deep)", fontFamily:"var(--mono)"}}>CREATE TABLE</span>.</h1>
      <p className="step-lede">
        Esta es la sintaxis. Léela como una receta:
        <span className="mono"> "crear tabla X con estas columnas (tipo, reglas)..."</span>.
        Vamos a ver las 4 tablas base; las otras siguen el mismo patrón.
      </p>

      <div className="row" style={{gap: 8, marginBottom: 14, flexWrap: "wrap"}}>
        {TABLES.map((tb, i) => (
          <button key={tb.name} className="btn"
            onClick={() => setActive(i)}
            style={{
              background: active === i ? `var(--${tb.cls === "sun" ? "sun" : tb.cls === "lav" ? "lav" : tb.cls === "sky" ? "sky" : "mint"})` : "white",
              padding: "8px 14px", fontSize: 13, fontFamily: "var(--mono)"
            }}
          >📄 {tb.name}</button>
        ))}
      </div>

      <div className="row" style={{alignItems: "flex-start", gap: 18}}>
        <div style={{flex: "1 1 460px", minWidth: 320}}>
          <div className="code-lined">
            <div className="header">
              <div className="dots"><span></span><span></span><span></span></div>
              <span className="mono">{t.name}.sql · CREATE TABLE</span>
            </div>
            <pre>
              <SqlHighlight code={t.sql} />
            </pre>
          </div>
        </div>

        <div style={{flex: "1 1 280px", minWidth: 260}}>
          <div className="callout">
            <span className="ico" style={{background:"var(--lav)"}}>📝</span>
            <div style={{flex: 1}}>
              <b>Notas sobre <span className="mono">{t.name}</span>:</b>
              <ul style={{margin: "8px 0 0 16px", padding: 0, lineHeight: 1.55, fontSize: 14}}>
                {t.notes.map((n, i) => <li key={i}>{n}</li>)}
              </ul>
            </div>
          </div>

          <div className="callout" style={{marginTop: 14, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
            <span className="ico">💡</span>
            <div>
              <b>Tipos en SQLite</b>: <span className="mono">INTEGER</span>, <span className="mono">REAL</span>, <span className="mono">TEXT</span>, <span className="mono">BLOB</span>. <span className="mono">DATE</span> y <span className="mono">TIME</span> realmente se guardan como texto, pero SQLite los entiende.
            </div>
          </div>
        </div>
      </div>

      <div className="callout" style={{marginTop: 18}}>
        <span className="ico" style={{background:"var(--mint)"}}>▶</span>
        <div>
          <b>En DB Browser:</b> pestaña <b>Execute SQL</b> → pega el código → pulsa el botón de play (F5).
          Si todo fue bien, verás "Query executed successfully". Cambia a <b>Database Structure</b> para ver tu tabla nueva.
        </div>
      </div>
    </>
  );
}
window.ModeloStep5 = ModeloStep5;

// SQL highlighter — simple regex pass
function SqlHighlight({ code }){
  const KW = /\b(CREATE|TABLE|PRIMARY|KEY|AUTOINCREMENT|NOT|NULL|UNIQUE|CHECK|FOREIGN|REFERENCES|DEFAULT|IN|AS|SELECT|FROM|WHERE|JOIN|ON|INSERT|INTO|VALUES|UPDATE|SET|DELETE|GROUP|BY|HAVING|ORDER|LIMIT|VIEW|INDEX)\b/g;
  const TY = /\b(INTEGER|TEXT|REAL|BLOB|DATE|TIME|DATETIME|BOOLEAN|DECIMAL)\b/g;
  const FN = /\b(CURRENT_DATE|CURRENT_TIME|CURRENT_TIMESTAMP|COUNT|SUM|AVG|MIN|MAX)\b/g;
  // tokenize line by line for stable layout
  const lines = code.split("\n");
  return lines.map((ln, li) => {
    // first replace strings, then numbers, then keywords/types
    let parts = [];
    let rest = ln;
    // comments
    if (/^\s*--/.test(rest)){
      return <div key={li}><span className="cm">{rest}</span>{"\n"}</div>;
    }
    // strings
    const strRe = /'[^']*'/g;
    let lastIdx = 0;
    let strMatches = [];
    rest.replace(strRe, (m, idx) => { strMatches.push({ idx, m }); return m; });

    // build a token list mixing text and string spans
    let chunks = [];
    let cursor = 0;
    strMatches.forEach((s) => {
      if (s.idx > cursor) chunks.push({ kind: "raw", text: rest.slice(cursor, s.idx) });
      chunks.push({ kind: "str", text: s.m });
      cursor = s.idx + s.m.length;
    });
    if (cursor < rest.length) chunks.push({ kind: "raw", text: rest.slice(cursor) });

    const renderRaw = (text, ki) => {
      const out = [];
      let i = 0;
      const re = new RegExp(
        "(--.*$)|(\\b(?:CREATE|TABLE|PRIMARY|KEY|AUTOINCREMENT|NOT|NULL|UNIQUE|CHECK|FOREIGN|REFERENCES|DEFAULT|IN|AS|SELECT|FROM|WHERE|JOIN|ON|INSERT|INTO|VALUES|UPDATE|SET|DELETE|GROUP|BY|HAVING|ORDER|LIMIT|VIEW|INDEX)\\b)|(\\b(?:INTEGER|TEXT|REAL|BLOB|DATE|TIME|DATETIME|BOOLEAN|DECIMAL)\\b)|(\\b(?:CURRENT_DATE|CURRENT_TIME|CURRENT_TIMESTAMP|COUNT|SUM|AVG|MIN|MAX)\\b)|(\\b\\d+(?:\\.\\d+)?\\b)",
        "g"
      );
      let m, last = 0;
      while ((m = re.exec(text)) !== null){
        if (m.index > last) out.push(text.slice(last, m.index));
        const [_, c, k, ty, fn, num] = m;
        if (c)  out.push(<span key={ki+"-c"+last} className="cm">{c}</span>);
        else if (k)  out.push(<span key={ki+"-k"+last} className="kw">{k}</span>);
        else if (ty) out.push(<span key={ki+"-t"+last} className="ty">{ty}</span>);
        else if (fn) out.push(<span key={ki+"-f"+last} className="cn">{fn}</span>);
        else if (num)out.push(<span key={ki+"-n"+last} className="num">{num}</span>);
        last = m.index + m[0].length;
      }
      if (last < text.length) out.push(text.slice(last));
      return out;
    };

    return (
      <div key={li}>
        {chunks.map((c, ci) =>
          c.kind === "str"
            ? <span key={ci} className="str">{c.text}</span>
            : <React.Fragment key={ci}>{renderRaw(c.text, ci)}</React.Fragment>
        )}
        {"\n"}
      </div>
    );
  });
}
window.SqlHighlight = SqlHighlight;
