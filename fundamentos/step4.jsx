// Fund · Step 4 — Frameworks
function FundStep4(){
  const FRAMEWORKS = {
    web_front: {
      title: "Frontend Web (lo que ves)",
      desc: "Librerías que te dan piezas listas para construir interfaces que viven en el navegador.",
      items: [
        { name: "React",   lang: "JS", popular: 95, blurb: "El rey. Hecho por Meta. Si dudas, React." },
        { name: "Vue",     lang: "JS", popular: 65, blurb: "Más fácil de empezar que React. Comunidad fuerte." },
        { name: "Svelte",  lang: "JS", popular: 45, blurb: "Compila a JS pequeñito. Sintaxis encantadora." },
        { name: "Angular", lang: "TS", popular: 50, blurb: "Pesado pero completo. Lo usa mucho la empresa." },
      ],
    },
    web_back: {
      title: "Backend / Servidor",
      desc: "Frameworks para servidores que reciben peticiones y devuelven datos (APIs).",
      items: [
        { name: "Express",      lang: "Node.js", popular: 90, blurb: "Mínimo y flexible. Lo más usado en JS." },
        { name: "Next.js",      lang: "JS/TS",   popular: 90, blurb: "Front + back en uno. Lo más popular hoy." },
        { name: "Django",       lang: "Python",  popular: 80, blurb: "'Batteries included'. Hace todo por ti." },
        { name: "FastAPI",      lang: "Python",  popular: 70, blurb: "Moderno y rapidísimo. Ideal para APIs." },
        { name: "Spring",       lang: "Java",    popular: 70, blurb: "El estándar empresarial." },
        { name: "Rails",        lang: "Ruby",    popular: 50, blurb: "Filosofía 'convención sobre configuración'." },
      ],
    },
    movil: {
      title: "Apps móviles",
      desc: "Para hacer apps que se publican en App Store y Google Play.",
      items: [
        { name: "React Native", lang: "JS/TS",  popular: 80, blurb: "Una sola base de código → iOS + Android." },
        { name: "Flutter",      lang: "Dart",   popular: 75, blurb: "De Google. Muy rápido y bello." },
        { name: "SwiftUI",      lang: "Swift",  popular: 65, blurb: "Nativo iOS. Lo más fluido en iPhone." },
        { name: "Jetpack Compose", lang: "Kotlin", popular: 60, blurb: "Nativo Android moderno." },
      ],
    },
    desktop: {
      title: "Apps de escritorio",
      desc: "Para hacer programas instalables en Windows, Mac y Linux.",
      items: [
        { name: "Electron",  lang: "JS/TS", popular: 80, blurb: "Usa una página web como app. (VS Code, Slack)" },
        { name: "Tauri",     lang: "Rust+JS", popular: 60, blurb: "Más ligero que Electron." },
        { name: ".NET MAUI", lang: "C#",    popular: 55, blurb: "Cross-platform de Microsoft." },
        { name: "Qt",        lang: "C++",   popular: 50, blurb: "Veterano. Apps profesionales." },
      ],
    },
  };

  const [cat, setCat] = React.useState("web_front");
  const c = FRAMEWORKS[cat];

  return (
    <>
      <h1 className="step-title">Frameworks: <span style={{color:"var(--sun-deep)"}}>poderes</span> prefabricados.</h1>
      <p className="step-lede">
        Un <b>framework</b> es como una caja de Lego avanzada para el lenguaje: te da bloques grandes y ya
        armados para no tener que reinventar la rueda. Hace fácil construir cosas complejas (interfaces,
        servidores, apps móviles…).
      </p>

      <div className="callout" style={{marginBottom: 18, background:"#dff0ff", borderColor:"var(--sky-deep)"}}>
        <span className="ico" style={{background:"var(--sky)"}}>🧱</span>
        <div>
          <b>Sin framework:</b> construyes pared por pared, ladrillo por ladrillo. <b>Con framework:</b> ya tienes la
          estructura, las ventanas y la puerta — tú decoras y haces tu app específica. <b>Costo:</b> aprendes
          la "forma de pensar" del framework.
        </div>
      </div>

      <div className="row" style={{gap: 8, marginBottom: 18, flexWrap:"wrap"}}>
        {Object.entries(FRAMEWORKS).map(([k, v]) => (
          <button key={k} className="btn"
            onClick={() => setCat(k)}
            style={{
              background: cat === k ? "var(--sun)" : "white",
              padding:"8px 14px", fontSize:14
            }}
          >{v.title}</button>
        ))}
      </div>

      <div className="reveal" key={cat}>
        <div style={{fontSize:14, color:"var(--ink-soft)", marginBottom: 12}}>{c.desc}</div>
        <div className="row" style={{gap: 14, flexWrap:"wrap"}}>
          {c.items.map(it => (
            <div key={it.name} style={{
              flex: "1 1 240px",
              border: "3px solid var(--line)",
              borderRadius: "var(--r-md)",
              padding: 14, background: "white",
              boxShadow: "var(--shadow)"
            }}>
              <div style={{display:"flex", alignItems:"baseline", gap: 8, marginBottom: 4}}>
                <div style={{fontWeight: 700, fontSize: 18}}>{it.name}</div>
                <div className="muted" style={{fontSize: 12, fontFamily: "var(--mono)"}}>{it.lang}</div>
              </div>
              <div style={{fontSize: 13, color: "var(--ink-soft)", marginBottom: 8, lineHeight: 1.4}}>{it.blurb}</div>
              {/* popularity bar */}
              <div style={{display:"flex", alignItems:"center", gap: 8, fontSize: 11}}>
                <span className="muted" style={{minWidth: 60}}>popularidad</span>
                <div style={{
                  flex: 1, height: 10, borderRadius: 999,
                  background: "#ece6d4", border: "2px solid var(--line)",
                  overflow: "hidden"
                }}>
                  <div style={{
                    width: `${it.popular}%`, height: "100%",
                    background: "var(--mint)"
                  }}></div>
                </div>
                <span className="mono" style={{fontSize: 11, minWidth: 28, textAlign:"right"}}>{it.popular}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="callout" style={{marginTop: 22}}>
        <span className="ico" style={{background:"var(--lav)"}}>🌟</span>
        <div>
          <b>Stack popular en 2026 para una app nueva:</b><br/>
          <span className="mono" style={{fontSize: 13}}>Next.js (front+back) · TypeScript · Supabase (BD+auth) · Tailwind (estilos) · Vercel (deploy)</span>
          <br/>Cubre el 90% de lo que necesitas con muy poca fricción.
        </div>
      </div>
    </>
  );
}
window.FundStep4 = FundStep4;
