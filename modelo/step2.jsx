// Modelo · Step 2 — Conoce DB Browser for SQLite
function ModeloStep2(){
  const [tab, setTab] = React.useState("que-es");

  return (
    <>
      <h1 className="step-title">Conoce <span style={{color:"var(--sky-deep)"}}>DB Browser for SQLite</span>.</h1>
      <p className="step-lede">
        Hasta ahora jugamos con datos en el navegador. Para tener una <b>base de datos real</b>,
        usaremos <b>SQLite</b> — el motor de BD más usado del mundo (vive en tu celular, navegador, autos…)
        — y un programa gratuito para abrirla visualmente: <b>DB Browser for SQLite</b>.
      </p>

      <div className="callout" style={{background:"#fff5d6", borderColor:"var(--sun-deep)", marginBottom: 18}}>
        <span className="ico">📌</span>
        <div>
          <b>Antes de empezar — un aviso honesto:</b> SQLite es perfecto para <b>aprender</b> y para apps
          que viven en <i>una sola máquina</i> con <i>un solo usuario</i> (un programa de escritorio, una
          app de notas en tu celular, prototipos). <b>No sirve para apps web o móviles que muchas personas
          usan a la vez</b> — no se distribuye, no centraliza datos. Veremos por qué y cómo se resuelve en el{" "}
          <a href="fundamentos-app.html" style={{color:"var(--coral-deep)", fontWeight: 700}}>Curso 05</a>{" "}
          (cliente-servidor, Supabase) y el{" "}
          <a href="conecta-codigo.html" style={{color:"var(--coral-deep)", fontWeight: 700}}>Curso 07</a>{" "}
          (conectar código con la base).
        </div>
      </div>

      <div className="row" style={{gap: 8, marginBottom: 18}}>
        {[
          ["que-es", "¿Qué es?"],
          ["descargar", "Descargar e instalar"],
          ["tour", "Tour por la interfaz"],
        ].map(([k, l]) => (
          <button key={k} className="btn"
            onClick={() => setTab(k)}
            style={{
              background: tab === k ? "var(--sky)" : "white",
              padding: "8px 14px", fontSize: 14
            }}
          >{l}</button>
        ))}
      </div>

      {tab === "que-es" && (
        <div className="reveal row" style={{alignItems:"flex-start", gap: 22}}>
          <div style={{flex: "1 1 360px"}}>
            <div className="callout" style={{background:"#dff0ff", borderColor:"var(--sky-deep)"}}>
              <span className="ico" style={{background:"var(--sky)"}}>💾</span>
              <div>
                <b>SQLite</b> es una base de datos que cabe en <i>un solo archivo</i> (<span className="mono">.sqlite</span> o <span className="mono">.db</span>).
                No necesita servidor, no necesita configuración: la abres como abrirías un PDF.
              </div>
            </div>
            <div className="callout" style={{background:"#fff5d6", borderColor:"var(--sun-deep)", marginTop: 14}}>
              <span className="ico">🖱️</span>
              <div>
                <b>DB Browser for SQLite</b> es la "lupa" para mirar dentro de ese archivo:
                ver las tablas, escribir SQL, importar Excel/CSV, exportar resultados.
              </div>
            </div>
            <div className="callout" style={{background:"#e0f7ec", borderColor:"var(--mint-deep)", marginTop: 14}}>
              <span className="ico" style={{background:"var(--mint)"}}>✓</span>
              <div>
                <b>Gratis y multiplataforma</b>. Funciona en Windows, macOS y Linux.
                Ideal para aprender — y muchas apps profesionales lo usan también.
              </div>
            </div>
          </div>
          <div style={{flex: "1 1 280px"}}>
            <div className="mini-table">
              <div className="cap sky">⚡ Por qué SQLite</div>
              <table>
                <tbody>
                  <tr><td>📁</td><td>Una base = un archivo</td></tr>
                  <tr><td>🆓</td><td>Software libre</td></tr>
                  <tr><td>🌍</td><td>El motor de BD más desplegado del planeta</td></tr>
                  <tr><td>🚀</td><td>Sin instalación de servidores</td></tr>
                  <tr><td>📱</td><td>Vive en tu celular, navegador, auto, electrodomésticos…</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === "descargar" && (
        <div className="reveal">
          <ol style={{lineHeight: 1.7, fontSize: 15, paddingLeft: 22}}>
            <li>
              Ve al sitio oficial: <a href="https://sqlitebrowser.org/" target="_blank" rel="noreferrer"
                style={{color:"var(--coral-deep)", fontWeight: 700}}>https://sqlitebrowser.org/</a>
            </li>
            <li>
              En el menú superior elige <b>Download</b>.
              Verás opciones para <b>Windows</b>, <b>macOS</b> y <b>Linux</b>.
            </li>
            <li>
              <b>Windows:</b> descarga el instalador <span className="mono">.msi</span> (Standard installer) y ejecútalo. Siguiente → Siguiente → Instalar.
            </li>
            <li>
              <b>macOS:</b> descarga el <span className="mono">.dmg</span>, ábrelo y arrastra el ícono a la carpeta <b>Aplicaciones</b>.
            </li>
            <li>
              <b>Linux:</b> en Ubuntu/Debian: <span className="mono">sudo apt install sqlitebrowser</span>.
            </li>
            <li>
              Abre el programa. Verás una ventana vacía. ¡Estás listo!
            </li>
          </ol>

          <div className="callout" style={{marginTop: 18}}>
            <span className="ico">💡</span>
            <div>
              También puedes usar la versión <b>portable</b> (un <span className="mono">.zip</span> que no requiere instalación) si no eres administrador de tu máquina.
            </div>
          </div>
        </div>
      )}

      {tab === "tour" && (
        <div className="reveal">
          <div className="row" style={{gap: 22, alignItems:"flex-start"}}>
            <div style={{flex: "1 1 380px"}}>
              {/* fake program window */}
              <div style={{
                border:"3px solid var(--line)", borderRadius: 12,
                boxShadow: "var(--shadow)", overflow: "hidden",
                background: "#f0eada",
              }}>
                <div style={{
                  display:"flex", alignItems:"center", gap:8,
                  background:"#e5dec5", padding:"8px 12px",
                  borderBottom: "2px solid var(--line)"
                }}>
                  <div style={{display:"flex", gap:6}}>
                    <span style={{width:12, height:12, borderRadius:"50%", background:"#ff5f57", border:"1.5px solid var(--line)"}}></span>
                    <span style={{width:12, height:12, borderRadius:"50%", background:"#febc2e", border:"1.5px solid var(--line)"}}></span>
                    <span style={{width:12, height:12, borderRadius:"50%", background:"#28c840", border:"1.5px solid var(--line)"}}></span>
                  </div>
                  <span style={{fontFamily:"var(--mono)", fontSize: 12, marginLeft: 8}}>DB Browser for SQLite — colegio.sqlite</span>
                </div>
                <div style={{
                  display:"flex", gap: 4, padding: "6px 10px",
                  background: "#eae3c8", fontSize: 11, fontFamily:"var(--mono)",
                  borderBottom: "2px solid var(--line)"
                }}>
                  {["Database Structure", "Browse Data", "Edit Pragmas", "Execute SQL"].map((t, i) => (
                    <span key={t} style={{
                      padding: "4px 10px",
                      borderRadius: "8px 8px 0 0",
                      background: i === 0 ? "#fbf3df" : "transparent",
                      border: i === 0 ? "2px solid var(--line)" : "2px solid transparent",
                      borderBottom: i === 0 ? "2px solid #fbf3df" : "2px solid transparent",
                      fontWeight: i === 0 ? 700 : 500,
                    }}>{t}</span>
                  ))}
                </div>
                <div style={{background: "#fbf3df", padding: 12, minHeight: 230, fontSize: 12, fontFamily: "var(--mono)"}}>
                  <div style={{fontWeight:700, marginBottom: 6}}>📁 Tables (3)</div>
                  <div style={{paddingLeft: 14, lineHeight: 1.6}}>
                    📄 colegios <span style={{color:"var(--ink-soft)"}}>(0 rows)</span><br/>
                    📄 usuarios <span style={{color:"var(--ink-soft)"}}>(0 rows)</span><br/>
                    📄 suscriptores <span style={{color:"var(--ink-soft)"}}>(0 rows)</span>
                  </div>
                  <div style={{fontWeight:700, marginTop:14, marginBottom: 6}}>📁 Indexes (0)</div>
                  <div style={{fontWeight:700, marginTop:14, marginBottom: 6}}>📁 Views (0)</div>
                </div>
              </div>
            </div>
            <div style={{flex: "1 1 300px"}}>
              <div className="callout">
                <span className="ico" style={{background:"var(--lav)"}}>1</span>
                <div><b>Database Structure</b> — el "esqueleto": ves tablas, índices, vistas. Aquí confirmas que tu CREATE TABLE funcionó.</div>
              </div>
              <div className="callout" style={{marginTop: 10}}>
                <span className="ico" style={{background:"var(--mint)"}}>2</span>
                <div><b>Browse Data</b> — ves y editas filas directamente, como en Excel.</div>
              </div>
              <div className="callout" style={{marginTop: 10}}>
                <span className="ico" style={{background:"var(--sun)"}}>3</span>
                <div><b>Execute SQL</b> — donde pegas y corres tu SQL (lo que más vamos a usar). ¡Pulsa <span className="mono">▶</span> o F5!</div>
              </div>
              <div className="callout" style={{marginTop: 10, background:"#ffe1db", borderColor:"var(--coral-deep)"}}>
                <span className="ico" style={{background:"var(--coral)"}}>💾</span>
                <div><b>No olvides "Write Changes"</b> (Ctrl+S). DB Browser no guarda automáticamente — los cambios se descartan si cierras sin guardar.</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
window.ModeloStep2 = ModeloStep2;
