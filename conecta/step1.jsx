// Cnx · Step 1 — ¿Cómo habla un programa con una BD?
function CnxStep1(){
  const [phase, setPhase] = React.useState(0);
  const phases = [
    { lab: "1. Conectarse",          desc: "El programa abre una conexión a la base. Como llamar por teléfono.", code: `const db = openDB("colegio.sqlite");` },
    { lab: "2. Preparar la consulta",desc: "Define el SQL a ejecutar, con parámetros para los valores variables.", code: `const sql = "SELECT * FROM alumnos WHERE curso_id = ?";` },
    { lab: "3. Ejecutar",            desc: "Envía la consulta a la BD junto con los valores. La BD trabaja, busca, agrega…", code: `const rows = db.all(sql, [3]);` },
    { lab: "4. Procesar resultado",  desc: "La BD responde con filas (un array de objetos). El programa hace algo con ellas.", code: `rows.forEach(r => console.log(r.nombre));` },
    { lab: "5. Cerrar conexión",     desc: "Cuando terminaste, cierras la línea. Buenos modales.", code: `db.close();` },
  ];

  return (
    <>
      <h1 className="step-title">Tu programa <span style={{color:"var(--coral-deep)"}}>llama por teléfono</span> a la base.</h1>
      <p className="step-lede">
        Hasta ahora escribiste SQL "a mano" en DB Browser. En una app real, es el <b>código</b> el que hace eso por ti.
        Siempre sigue los mismos 5 pasos, sin importar el lenguaje ni la base. Hagamos un tour:
      </p>

      <div className="row" style={{gap: 8, marginBottom: 18, flexWrap:"wrap"}}>
        {phases.map((p, i) => (
          <button key={i} className="btn"
            onClick={() => setPhase(i)}
            style={{
              background: phase === i ? "var(--coral)" : "white",
              padding:"8px 14px", fontSize:13,
              flex:"1 1 160px", textAlign:"left",
            }}
          >{p.lab}</button>
        ))}
      </div>

      <div className="reveal" key={phase}>
        <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
          <div style={{flex:"1 1 320px"}}>
            <div className="callout" style={{background:"white"}}>
              <span className="ico" style={{background:"var(--coral)", fontSize: 18}}>{phase + 1}</span>
              <div>
                <div style={{fontWeight: 700, fontSize: 18, marginBottom: 4}}>{phases[phase].lab}</div>
                <div style={{fontSize: 15, lineHeight: 1.5}}>{phases[phase].desc}</div>
              </div>
            </div>
          </div>
          <div style={{flex:"1 1 320px"}}>
            <div className="code-lined">
              <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">javascript</span></div>
              <pre><SqlHighlight code={phases[phase].code} /></pre>
            </div>
          </div>
        </div>
      </div>

      {/* visual diagram */}
      <div style={{
        marginTop: 22, padding: 22,
        background:"white", border:"3px solid var(--line)",
        borderRadius:"var(--r-md)", boxShadow:"var(--shadow)",
        display:"flex", alignItems:"center", justifyContent:"center", gap: 30,
        flexWrap:"wrap",
      }}>
        <Node emoji="📝" lab="Tu código" sub="App / script" col="var(--sky)" />
        <Arrow2 label="SQL + parámetros" right />
        <Node emoji="📚" lab="Driver / librería" sub="better-sqlite3, psycopg…" col="var(--lav)" />
        <Arrow2 label="protocolo" right />
        <Node emoji="💾" lab="Base de datos" sub="SQLite, Postgres…" col="var(--coral)" />
      </div>

      <div className="callout" style={{marginTop: 22, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
        <span className="ico">📦</span>
        <div>
          <b>El driver/librería</b> es el "traductor": convierte tu llamada en código al protocolo
          que entiende cada BD. Así, cambiar de SQLite a PostgreSQL casi solo requiere cambiar el driver.
        </div>
      </div>
    </>
  );
}
window.CnxStep1 = CnxStep1;

function Node({ emoji, lab, sub, col }){
  return (
    <div style={{
      padding: "14px 16px",
      background: col, border:"3px solid var(--line)",
      borderRadius: 14, textAlign:"center", minWidth: 120,
      boxShadow: "3px 3px 0 var(--line)",
    }}>
      <div style={{fontSize: 28}}>{emoji}</div>
      <div style={{fontWeight: 700, fontSize: 13, marginTop: 4}}>{lab}</div>
      {sub && <div style={{fontSize: 10, fontFamily:"var(--mono)", color:"var(--ink-soft)", marginTop:2}}>{sub}</div>}
    </div>
  );
}
function Arrow2({ label, right }){
  return (
    <div style={{textAlign:"center"}}>
      <div style={{fontFamily:"var(--mono)", fontSize: 10, color:"var(--coral-deep)", fontWeight: 700, marginBottom: 2}}>{label}</div>
      <div style={{fontSize: 22, fontWeight: 700, color:"var(--coral-deep)"}}>{right ? "→" : "←"}</div>
    </div>
  );
}
