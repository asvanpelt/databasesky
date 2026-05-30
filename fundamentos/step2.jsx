// Fund · Step 2 — ¿Dónde corre? escritorio, web, móvil, servidor
function FundStep2(){
  const [active, setActive] = React.useState("web");

  const envs = {
    escritorio: {
      cls: "lav", emoji: "🖥️",
      title: "App de escritorio",
      desc: "Vive instalada en tu computadora. Funciona aunque no haya internet. Necesita un instalador por sistema operativo (Windows, macOS, Linux).",
      examples: ["Photoshop", "VS Code", "Spotify Desktop", "DB Browser SQLite"],
      pros: ["Rápida (sin red)", "Acceso al hardware", "Funciona offline"],
      cons: ["Instalación por SO", "Actualizar es engorroso", "Difícil de distribuir"],
    },
    web: {
      cls: "sky", emoji: "🌐",
      title: "App web",
      desc: "Vive en un servidor; tú la usas desde el navegador. No instalas nada. Recibe actualizaciones al instante. Necesita internet.",
      examples: ["Gmail", "Google Docs", "Notion", "esta misma página 👀"],
      pros: ["Sin instalación", "Multiplataforma", "Actualizaciones inmediatas"],
      cons: ["Requiere internet", "Limitada al navegador", "Latencia de red"],
    },
    movil: {
      cls: "mint", emoji: "📱",
      title: "App móvil",
      desc: "Diseñada para celulares y tablets. Se baja desde una tienda (App Store / Google Play). Aprovecha cámara, GPS, notificaciones push.",
      examples: ["WhatsApp", "TikTok", "Uber", "Eventifica (app del colegio)"],
      pros: ["Notificaciones", "Acceso a sensores", "Optimizada para toque"],
      cons: ["Aprobación de tienda", "Dos plataformas (iOS+Android)", "Actualizaciones por usuario"],
    },
    servidor: {
      cls: "coral", emoji: "🖧",
      title: "Programa en un servidor",
      desc: "Sin interfaz humana directa: responde a otras apps. Es el 'backend' que dará data a tu web o móvil. Corre 24/7 en la nube.",
      examples: ["API de Twitter", "El backend de WhatsApp", "Bots de Discord"],
      pros: ["Centraliza datos", "Atiende a muchos clientes", "Mucho poder de cómputo"],
      cons: ["Cuesta dinero", "Necesita mantenimiento", "Si falla, todos fallan"],
    },
  };

  const a = envs[active];

  return (
    <>
      <h1 className="step-title">Una app puede correr en muchos <span style={{color:"var(--lav-deep)"}}>lugares</span>.</h1>
      <p className="step-lede">
        El mismo problema (un colegio, una tienda, un juego) puede tener apps que viven en lugares
        muy diferentes. Cada lugar tiene sus ventajas e inconvenientes. Toca uno para verlo:
      </p>

      <div className="row" style={{gap: 8, marginBottom: 18, flexWrap:"wrap"}}>
        {Object.entries(envs).map(([k, v]) => (
          <button key={k} className="btn"
            onClick={() => setActive(k)}
            style={{
              background: active === k ? `var(--${v.cls})` : "white",
              padding:"10px 18px", fontSize:14, flex:"1 1 160px"
            }}
          >{v.emoji} {v.title}</button>
        ))}
      </div>

      <div className="reveal" key={active}>
        <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
          <div style={{flex:"1 1 360px"}}>
            <div className="callout" style={{background:`var(--${a.cls === "sky" ? "sky" : a.cls})`, opacity:1}}>
              <span className="ico" style={{background:"white", fontSize:24}}>{a.emoji}</span>
              <div>
                <div style={{fontWeight:700, fontSize:20, marginBottom:6}}>{a.title}</div>
                <div style={{fontSize:15, lineHeight:1.5}}>{a.desc}</div>
              </div>
            </div>

            <div style={{marginTop: 14}}>
              <div style={{fontWeight:600, fontSize:13, marginBottom:8, color:"var(--ink-soft)"}}>EJEMPLOS</div>
              <div className="row" style={{gap:6, flexWrap:"wrap"}}>
                {a.examples.map(e => (
                  <span key={e} className="chip">{e}</span>
                ))}
              </div>
            </div>
          </div>

          <div style={{flex:"1 1 280px"}}>
            <div className="cnst-row">
              <div className="cnst-card good">
                <div className="lab">✓ Lo bueno</div>
                <ul style={{margin: "4px 0 0 14px", padding: 0, lineHeight: 1.6, fontSize: 14}}>
                  {a.pros.map(p => <li key={p}>{p}</li>)}
                </ul>
              </div>
              <div className="cnst-card bad">
                <div className="lab">✗ Lo difícil</div>
                <ul style={{margin: "4px 0 0 14px", padding: 0, lineHeight: 1.6, fontSize: 14}}>
                  {a.cons.map(c => <li key={c}>{c}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="callout" style={{marginTop: 22, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
        <span className="ico">🔮</span>
        <div>
          <b>Spoiler:</b> casi toda app moderna combina <b>dos partes</b>: una "cara" (web, móvil o escritorio)
          + un servidor en la nube. La cara muestra cosas; el servidor guarda los datos y los entrega.
          Esa combinación se llama <b>cliente-servidor</b>, y la veremos en el Paso 7.
        </div>
      </div>
    </>
  );
}
window.FundStep2 = FundStep2;
