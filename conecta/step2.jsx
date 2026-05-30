// Cnx · Step 2 — JavaScript + SQLite local
function CnxStep2(){
  const [tab, setTab] = React.useState("setup");

  return (
    <>
      <h1 className="step-title">JavaScript + <span style={{color:"var(--sky-deep)"}}>SQLite local</span> con Node.js</h1>
      <p className="step-lede">
        Vamos a leer el <span className="mono">colegio.sqlite</span> que creaste en el Curso 03 usando código.
        Para esto usamos <b>Node.js</b> (que permite correr JavaScript fuera del navegador) y la librería
        <b> better-sqlite3</b>, que es simple y rápida.
      </p>

      <div className="row" style={{gap: 8, marginBottom: 18, flexWrap:"wrap"}}>
        {[
          ["setup",  "1. Setup"],
          ["read",   "2. SELECT (leer)"],
          ["write",  "3. INSERT/UPDATE/DELETE"],
          ["param",  "4. Parámetros seguros"],
        ].map(([k, l]) => (
          <button key={k} className="btn"
            onClick={() => setTab(k)}
            style={{
              background: tab === k ? "var(--sky)" : "white",
              padding:"8px 14px", fontSize:13
            }}
          >{l}</button>
        ))}
      </div>

      {tab === "setup" && (
        <div className="reveal">
          <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
            <div style={{flex:"1 1 360px"}}>
              <div style={{fontWeight:700, fontSize:14, marginBottom:8}}>Terminal</div>
              <div className="code-lined">
                <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">bash</span></div>
                <pre><SqlHighlight code={`# 1. Asegúrate de tener Node.js (https://nodejs.org)
node --version

# 2. Crea una carpeta y entra
mkdir mi-colegio && cd mi-colegio

# 3. Inicia el proyecto
npm init -y

# 4. Instala la librería SQLite
npm install better-sqlite3

# 5. Copia tu colegio.sqlite a esta carpeta`} /></pre>
              </div>
            </div>
            <div style={{flex:"1 1 280px"}}>
              <div className="callout">
                <span className="ico" style={{background:"var(--sky)"}}>📚</span>
                <div>
                  <b>better-sqlite3</b> es la librería más popular para SQLite en Node.js. Es síncrona (más fácil
                  de leer que las versiones async) y muy rápida.
                </div>
              </div>
              <div className="callout" style={{marginTop:14}}>
                <span className="ico" style={{background:"var(--mint)"}}>📁</span>
                <div>
                  <b>colegio.sqlite</b> es el archivo que generaste en el Curso 03. Copia ese mismo archivo
                  a la carpeta del proyecto y úsalo desde Node.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "read" && (
        <div className="reveal">
          <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
            <div style={{flex:"1 1 360px"}}>
              <div className="code-lined">
                <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">leer.js</span></div>
                <pre><SqlHighlight code={`const Database = require('better-sqlite3');
const db = new Database('colegio.sqlite');

// SELECT que devuelve muchas filas
const stmt = db.prepare(
  "SELECT id, nombre FROM suscriptores WHERE tipo = 'alumno'"
);
const alumnos = stmt.all();

console.log("Alumnos encontrados:", alumnos.length);
alumnos.forEach(a => {
  console.log(\`  #\${a.id} - \${a.nombre}\`);
});

db.close();`} /></pre>
              </div>
            </div>
            <div style={{flex:"1 1 280px"}}>
              <div style={{fontWeight: 700, fontSize: 13, marginBottom: 8, color:"var(--ink-soft)"}}>📺 Salida</div>
              <div style={{
                background:"#1a1a30", color:"#7fe0b3",
                border:"3px solid var(--line)", borderRadius:"var(--r-md)",
                padding: 14, fontFamily:"var(--mono)", fontSize: 13, lineHeight: 1.6,
                boxShadow:"var(--shadow)",
              }}>
                ▸ node leer.js<br/>
                Alumnos encontrados: 5<br/>
                &nbsp;&nbsp;#1 - Lucía Pérez<br/>
                &nbsp;&nbsp;#2 - Mateo Gómez<br/>
                &nbsp;&nbsp;#3 - Sofía Ramírez<br/>
                &nbsp;&nbsp;#4 - Diego Soto<br/>
                &nbsp;&nbsp;#5 - Valeria Torres
              </div>
              <div className="callout" style={{marginTop:14}}>
                <span className="ico" style={{background:"var(--sky)"}}>📦</span>
                <div>
                  <b>.all()</b> devuelve todas las filas como array de objetos. Cada fila es un objeto JS con
                  las columnas como propiedades.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "write" && (
        <div className="reveal">
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">escribir.js</span></div>
            <pre><SqlHighlight code={`const Database = require('better-sqlite3');
const db = new Database('colegio.sqlite');

// INSERT
const ins = db.prepare(
  "INSERT INTO suscriptores (colegio_id, nombre, tipo) VALUES (?, ?, ?)"
);
const r1 = ins.run(1, 'Pablo Núñez', 'alumno');
console.log("Insertado id:", r1.lastInsertRowid);

// UPDATE
const upd = db.prepare(
  "UPDATE suscriptores SET email = ? WHERE id = ?"
);
const r2 = upd.run('pablo@gmail.com', r1.lastInsertRowid);
console.log("Filas modificadas:", r2.changes);

// DELETE
const del = db.prepare("DELETE FROM suscriptores WHERE id = ?");
const r3 = del.run(r1.lastInsertRowid);
console.log("Filas borradas:", r3.changes);

db.close();`} /></pre>
          </div>
          <div className="callout" style={{marginTop: 18}}>
            <span className="ico" style={{background:"var(--mint)"}}>🔧</span>
            <div>
              <b>.run()</b> se usa para SQL que no devuelve filas (INSERT/UPDATE/DELETE). Devuelve un objeto
              con <span className="mono">changes</span> (cuántas filas se afectaron) y <span className="mono">lastInsertRowid</span>{" "}
              (el id de la fila recién insertada).
            </div>
          </div>
        </div>
      )}

      {tab === "param" && (
        <div className="reveal">
          <div className="cnst-row">
            <div className="cnst-card bad">
              <div className="lab">✗ NUNCA hagas esto</div>
              <div className="code-lined" style={{boxShadow:"none"}}>
                <pre style={{padding: 10}}><SqlHighlight code={`const nombre = obtenerInputUsuario();

// peligroso! El usuario puede inyectar SQL
const sql = "SELECT * FROM users WHERE nombre = '" + nombre + "'";
db.prepare(sql).all();

// si el usuario escribe: x' OR '1'='1
// el SQL queda: WHERE nombre = 'x' OR '1'='1' → devuelve TODO 😱`} /></pre>
              </div>
            </div>
            <div className="cnst-card good">
              <div className="lab">✓ Siempre con parámetros</div>
              <div className="code-lined" style={{boxShadow:"none"}}>
                <pre style={{padding: 10}}><SqlHighlight code={`const nombre = obtenerInputUsuario();

// seguro: ? es un placeholder. La librería escapa por ti.
const stmt = db.prepare(
  "SELECT * FROM users WHERE nombre = ?"
);
const filas = stmt.all(nombre);

// no importa qué meta el usuario, no podrá inyectar SQL.`} /></pre>
              </div>
            </div>
          </div>
          <div className="callout" style={{marginTop: 14, background:"#ffe1db", borderColor:"var(--coral-deep)"}}>
            <span className="ico" style={{background:"var(--coral)"}}>⚠</span>
            <div>
              <b>SQL Injection</b> es la vulnerabilidad #1 de la historia. Cualquiera puede borrar tu base
              si concatenas strings. <b>Usa siempre parámetros (<span className="mono">?</span>)</b>. Es una sola línea de diferencia.
            </div>
          </div>
        </div>
      )}
    </>
  );
}
window.CnxStep2 = CnxStep2;
