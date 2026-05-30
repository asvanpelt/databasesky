// Cnx · Step 8 — Reto final + recordatorio de backend
function CnxStep8(){
  const [chosen, setChosen] = React.useState(null);

  const PATHS = [
    {
      id: "local",
      title: "App local · una sola persona",
      ex: "Tu propio gestor de gastos, una libreta personal, un script que organiza tus fotos.",
      stack: ["JS o Python", "SQLite (archivo)"],
      backend: false,
      color: "var(--sky)",
      emoji: "💻"
    },
    {
      id: "web",
      title: "App web · muchos usuarios",
      ex: "Tu portfolio con login, un blog con comentarios, una app SaaS.",
      stack: ["React/Next.js (frontend)", "Supabase (BD + auth)", "(opcional) Edge Functions"],
      backend: true,
      color: "var(--mint)",
      emoji: "🌐"
    },
    {
      id: "movil",
      title: "App móvil · usuarios en sus celulares",
      ex: "La app del colegio, un delivery, una red social.",
      stack: ["React Native / Flutter", "Supabase (BD + auth + storage)", "Notificaciones push"],
      backend: true,
      color: "var(--coral)",
      emoji: "📱"
    },
  ];

  return (
    <>
      <h1 className="step-title">🎓 Reto final: <span style={{color:"var(--coral-deep)"}}>elige tu camino</span>.</h1>
      <p className="step-lede">
        Antes de cerrar, recapitulemos con un mini-reto: tu próximo proyecto puede tener formas
        muy distintas. <b>Elige una</b> y abajo te muestro qué stack mínimo necesitas.
      </p>

      <div className="row" style={{gap: 14, marginBottom: 22, flexWrap:"wrap"}}>
        {PATHS.map(p => (
          <button key={p.id}
            onClick={() => setChosen(p.id)}
            style={{
              flex:"1 1 280px",
              textAlign:"left",
              padding: 18,
              background: chosen === p.id ? p.color : "white",
              border: "3px solid var(--line)",
              borderRadius: "var(--r-md)",
              boxShadow: chosen === p.id ? "var(--shadow-lg)" : "var(--shadow)",
              cursor: "pointer",
              transition: "transform .12s, box-shadow .12s",
              fontFamily: "inherit",
              transform: chosen === p.id ? "translate(-2px, -2px)" : "none",
            }}
          >
            <div style={{fontSize: 38, marginBottom: 6}}>{p.emoji}</div>
            <div style={{fontWeight: 700, fontSize: 18, marginBottom: 6}}>{p.title}</div>
            <div style={{fontSize: 13, color:"var(--ink-soft)"}}>{p.ex}</div>
          </button>
        ))}
      </div>

      {chosen && (() => {
        const p = PATHS.find(x => x.id === chosen);
        return (
          <div className="reveal" key={chosen}>
            <div className="callout" style={{background: p.color}}>
              <span className="ico" style={{background:"white"}}>{p.emoji}</span>
              <div>
                <div style={{fontWeight: 700, fontSize: 18}}>{p.title}</div>
                <div style={{marginTop: 8, fontSize: 14}}>
                  <b>Stack mínimo:</b>
                  <div style={{display:"flex", flexWrap:"wrap", gap: 6, marginTop: 6}}>
                    {p.stack.map(s => (
                      <span key={s} className="chip" style={{background:"white"}}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {p.backend ? (
              <div className="callout" style={{marginTop: 14, background:"#ede2ff", borderColor:"var(--lav-deep)"}}>
                <span className="ico" style={{background:"var(--lav)"}}>⚠</span>
                <div>
                  <b>Importante — necesitas backend (o equivalente):</b><br/>
                  Cuando tu app la usan <b>muchas personas en distintos dispositivos</b>, no puedes
                  guardar la BD en un archivo local. Cada usuario tendría su propia base, nada se compartiría
                  y el dueño de la app no podría ver lo que pasa. <b>Por eso necesitas SQLite NO es opción aquí.</b><br/><br/>
                  Tienes dos caminos:
                  <ul style={{margin:"6px 0 0 18px", padding: 0, lineHeight:1.7}}>
                    <li>Construir un <b>backend tú mismo</b> (Node + Express, Django, etc.) que tenga una base PostgreSQL en un servidor que tú alquilas → mucha flexibilidad, mucho trabajo.</li>
                    <li>Usar un <b>BaaS</b> (Backend as a Service) como <b>Supabase</b> → te da BD + auth + storage + APIs ya listas. <b>Recomendado</b> para empezar.</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="callout" style={{marginTop: 14, background:"#e0f7ec", borderColor:"var(--mint-deep)"}}>
                <span className="ico" style={{background:"var(--mint)"}}>✓</span>
                <div>
                  <b>SQLite te alcanza.</b> Una app local de un solo usuario es el caso ideal de SQLite —
                  cero servidor, cero configuración, cero costos. Distribuyes tu app con el archivo .sqlite
                  (vacío o con datos iniciales) y listo.
                </div>
              </div>
            )}
          </div>
        );
      })()}

      <div style={{
        marginTop: 30, padding: 22,
        background: "#1f1f33", color: "#f6f4ed",
        border: "3px solid var(--line)", borderRadius: "var(--r-md)",
        boxShadow: "var(--shadow-lg)",
      }}>
        <div style={{fontSize: 22, fontWeight: 700, marginBottom: 12, color: "#ffd34d"}}>
          🎉 Resumen de toda la Aventura SQL
        </div>
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))", gap: 12, fontSize: 14, lineHeight: 1.5}}>
          <ResumeItem n="01-02" lab="Bases de datos básicas" desc="qué son, tablas, llaves, SQL, JOIN" />
          <ResumeItem n="03-04" lab="Caso real: app de colegio" desc="modelado completo + consultas profesionales" />
          <ResumeItem n="05"    lab="Mapa del territorio" desc="lenguajes, frameworks, cliente-servidor, Supabase" />
          <ResumeItem n="06"    lab="Algoritmia" desc="pseudocódigo, variables, condicionales, bucles, funciones" />
          <ResumeItem n="07"    lab="Código + base" desc="JS y Python conectando a SQLite y Supabase" />
        </div>
        <div style={{
          marginTop: 18, padding: 14, background: "rgba(255,211,77,.12)",
          border: "2px solid #ffd34d", borderRadius: 10, fontSize: 14,
        }}>
          <b>🧠 La regla mental que vas a llevarte:</b><br/>
          ¿Una persona, una máquina? → <b>SQLite local</b>, tu programa habla directo con el archivo.<br/>
          ¿Muchas personas, distintos dispositivos? → <b>Backend</b> (propio o Supabase) que centraliza
          una BD compartida (Postgres, MySQL), y tu app la consulta por internet.
        </div>
      </div>

      <div style={{textAlign:"center", marginTop: 28}}>
        <a href="index.html" className="btn primary" style={{textDecoration:"none", padding:"14px 30px", fontSize:16}}>
          🏁 Volver al inicio
        </a>
      </div>
    </>
  );
}
window.CnxStep8 = CnxStep8;

function ResumeItem({ n, lab, desc }){
  return (
    <div style={{
      background:"rgba(255,255,255,.05)",
      border:"1px solid rgba(255,255,255,.12)",
      borderRadius: 8,
      padding: 10,
    }}>
      <div style={{
        display:"inline-block", padding:"2px 8px", borderRadius:4,
        background:"var(--coral)", color:"var(--ink)",
        fontFamily:"var(--mono)", fontSize: 11, fontWeight: 700,
        marginBottom: 6
      }}>{n}</div>
      <div style={{fontWeight: 700, fontSize: 14}}>{lab}</div>
      <div style={{fontSize: 12, color: "#a0a0c0", marginTop: 2}}>{desc}</div>
    </div>
  );
}
