// Cnx · Step 3 — Python + SQLite
function CnxStep3(){
  const [tab, setTab] = React.useState("read");

  return (
    <>
      <h1 className="step-title">Python + <span style={{color:"var(--mint-deep)"}}>SQLite</span> (viene incluido)</h1>
      <p className="step-lede">
        Python trae <span className="mono">sqlite3</span> en su biblioteca estándar. <b>No necesitas instalar nada</b> extra.
        Mismo concepto, sintaxis distinta.
      </p>

      <div className="row" style={{gap: 8, marginBottom: 18, flexWrap:"wrap"}}>
        {[
          ["read",  "1. SELECT (leer)"],
          ["write", "2. INSERT/UPDATE/DELETE"],
          ["param", "3. Parámetros seguros"],
          ["with",  "4. with statement (limpio)"],
        ].map(([k, l]) => (
          <button key={k} className="btn"
            onClick={() => setTab(k)}
            style={{
              background: tab === k ? "var(--mint)" : "white",
              padding:"8px 14px", fontSize:13
            }}
          >{l}</button>
        ))}
      </div>

      {tab === "read" && (
        <div className="reveal">
          <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
            <div style={{flex:"1 1 360px"}}>
              <div className="code-lined">
                <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">leer.py</span></div>
                <pre><SqlHighlight code={`import sqlite3

# 1. Conectarse
conn = sqlite3.connect("colegio.sqlite")
conn.row_factory = sqlite3.Row  # filas como diccionarios

# 2. Cursor (para ejecutar consultas)
cur = conn.cursor()

# 3. Ejecutar SELECT
cur.execute("SELECT id, nombre FROM suscriptores WHERE tipo = 'alumno'")
alumnos = cur.fetchall()

# 4. Recorrer resultados
print(f"Alumnos: {len(alumnos)}")
for a in alumnos:
    print(f"  #{a['id']} - {a['nombre']}")

# 5. Cerrar
conn.close()`} /></pre>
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
                ▸ python leer.py<br/>
                Alumnos: 5<br/>
                &nbsp;&nbsp;#1 - Lucía Pérez<br/>
                &nbsp;&nbsp;#2 - Mateo Gómez<br/>
                &nbsp;&nbsp;#3 - Sofía Ramírez<br/>
                &nbsp;&nbsp;#4 - Diego Soto<br/>
                &nbsp;&nbsp;#5 - Valeria Torres
              </div>
              <div className="callout" style={{marginTop:14}}>
                <span className="ico" style={{background:"var(--mint)"}}>🐍</span>
                <div>
                  <b>row_factory = Row</b> hace que cada fila se pueda acceder por nombre de columna
                  (<span className="mono">a['nombre']</span>) en vez de por índice (<span className="mono">a[1]</span>).
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "write" && (
        <div className="reveal">
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">escribir.py</span></div>
            <pre><SqlHighlight code={`import sqlite3

conn = sqlite3.connect("colegio.sqlite")
cur  = conn.cursor()

# INSERT
cur.execute(
    "INSERT INTO suscriptores (colegio_id, nombre, tipo) VALUES (?, ?, ?)",
    (1, "Pablo Núñez", "alumno")
)
nuevo_id = cur.lastrowid
print(f"Insertado id: {nuevo_id}")

# UPDATE
cur.execute(
    "UPDATE suscriptores SET email = ? WHERE id = ?",
    ("pablo@gmail.com", nuevo_id)
)
print(f"Filas modificadas: {cur.rowcount}")

# DELETE
cur.execute("DELETE FROM suscriptores WHERE id = ?", (nuevo_id,))
print(f"Filas borradas: {cur.rowcount}")

# 🔴 Importante: confirmar cambios
conn.commit()
conn.close()`} /></pre>
          </div>
          <div className="callout" style={{marginTop: 18, background:"#ffe1db", borderColor:"var(--coral-deep)"}}>
            <span className="ico" style={{background:"var(--coral)"}}>💾</span>
            <div>
              <b>¡No olvides <span className="mono">conn.commit()</span>!</b> En sqlite3 de Python, los INSERT/UPDATE/DELETE
              quedan "pendientes" hasta que confirmes con commit. Si cierras sin commit, los cambios se pierden.
            </div>
          </div>
        </div>
      )}

      {tab === "param" && (
        <div className="reveal">
          <div className="cnst-row">
            <div className="cnst-card bad">
              <div className="lab">✗ NUNCA</div>
              <div className="code-lined" style={{boxShadow:"none"}}>
                <pre style={{padding: 10}}><SqlHighlight code={`nombre = input("Tu nombre: ")

# peligroso!
cur.execute(
    f"SELECT * FROM users WHERE nombre = '{nombre}'"
)

# si escriben: x' OR '1'='1
# devuelve TODO 😱`} /></pre>
              </div>
            </div>
            <div className="cnst-card good">
              <div className="lab">✓ Siempre con tuplas</div>
              <div className="code-lined" style={{boxShadow:"none"}}>
                <pre style={{padding: 10}}><SqlHighlight code={`nombre = input("Tu nombre: ")

# seguro: ? + tupla con los valores
cur.execute(
    "SELECT * FROM users WHERE nombre = ?",
    (nombre,)
)

# Python escapa por ti.`} /></pre>
              </div>
            </div>
          </div>
          <div className="callout" style={{marginTop: 14, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
            <span className="ico">🛡️</span>
            <div>
              <b>El truco de la coma:</b> <span className="mono">(nombre,)</span> con coma es una tupla de 1 elemento.
              Sin coma es solo un paréntesis y Python se confunde. Detalle pequeño pero clave.
            </div>
          </div>
        </div>
      )}

      {tab === "with" && (
        <div className="reveal">
          <div className="callout" style={{marginBottom: 14, background:"white"}}>
            <span className="ico" style={{background:"var(--mint)"}}>🧹</span>
            <div>
              <b>"with" statement:</b> abre la conexión y la cierra <i>automáticamente</i> aunque algo falle.
              Es el estilo Python recomendado.
            </div>
          </div>
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">limpio.py</span></div>
            <pre><SqlHighlight code={`import sqlite3

with sqlite3.connect("colegio.sqlite") as conn:
    conn.row_factory = sqlite3.Row
    cur = conn.cursor()
    cur.execute(
        "SELECT nombre FROM suscriptores WHERE tipo = ?",
        ("alumno",)
    )
    for fila in cur.fetchall():
        print(fila["nombre"])
    # 🎉 conn.commit() y conn.close() automáticos`} /></pre>
          </div>
        </div>
      )}
    </>
  );
}
window.CnxStep3 = CnxStep3;
