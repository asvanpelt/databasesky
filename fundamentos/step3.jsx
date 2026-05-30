// Fund · Step 3 — Tour por los lenguajes
function FundStep3(){
  const LANGS = [
    { name:"JavaScript",  emoji:"🟡", uses:["Web (todo)", "Móvil (React Native)", "Servidor (Node.js)"],
      vibe:"Universal y omnipresente — el único lenguaje que el navegador entiende.",
      sample: `function saludar(nombre) {\n  return "Hola " + nombre;\n}` },
    { name:"Python",      emoji:"🐍", uses:["Datos / IA", "Servidor", "Scripts"],
      vibe:"Fácil de leer. Rey del análisis de datos, machine learning y automatización.",
      sample: `def saludar(nombre):\n    return f"Hola {nombre}"` },
    { name:"TypeScript",  emoji:"🟦", uses:["Web", "Servidor"],
      vibe:"JavaScript con tipos. Atrapa errores antes de correr el programa.",
      sample: `function saludar(nombre: string): string {\n  return "Hola " + nombre;\n}` },
    { name:"Java",        emoji:"☕", uses:["Apps empresariales", "Android (clásico)"],
      vibe:"Robusto y verboso. Bancos, gobiernos, sistemas grandes.",
      sample: `public String saludar(String nombre) {\n  return "Hola " + nombre;\n}` },
    { name:"C#",          emoji:"🟣", uses:["Apps Windows", "Videojuegos (Unity)"],
      vibe:"Hermano de Java de Microsoft. Detrás de muchos juegos AAA.",
      sample: `string Saludar(string nombre) {\n    return "Hola " + nombre;\n}` },
    { name:"Swift",       emoji:"🍎", uses:["iOS", "macOS"],
      vibe:"El lenguaje oficial de Apple. Solo apps para el ecosistema Apple.",
      sample: `func saludar(_ nombre: String) -> String {\n    return "Hola \\(nombre)"\n}` },
    { name:"Kotlin",      emoji:"🟪", uses:["Android moderno"],
      vibe:"El lenguaje oficial moderno de Android. Reemplazó a Java en muchos casos.",
      sample: `fun saludar(nombre: String): String {\n    return "Hola $nombre"\n}` },
    { name:"Go",          emoji:"🦫", uses:["Servidores", "Herramientas CLI"],
      vibe:"Simple y rapidísimo. Creado en Google. Detrás de Docker y Kubernetes.",
      sample: `func saludar(nombre string) string {\n    return "Hola " + nombre\n}` },
    { name:"Rust",        emoji:"🦀", uses:["Sistemas", "Servidores críticos"],
      vibe:"Muy rápido y muy seguro. Difícil de aprender, pero querido por todos.",
      sample: `fn saludar(nombre: &str) -> String {\n    format!("Hola {}", nombre)\n}` },
    { name:"PHP",         emoji:"🐘", uses:["Web (clásico)"],
      vibe:"Detrás de WordPress y mucho de la web tradicional. Vivo y coleando.",
      sample: `function saludar($nombre) {\n    return "Hola $nombre";\n}` },
    { name:"SQL",         emoji:"💾", uses:["Bases de datos"],
      vibe:"No es general — es solo para bases. Ya lo conoces. 😉",
      sample: `SELECT 'Hola ' || nombre FROM personas;` },
    { name:"HTML/CSS",    emoji:"🎨", uses:["Web"],
      vibe:"En realidad no son lenguajes de programación: son marcado y estilo. Pero los necesitas siempre.",
      sample: `<h1 class="hola">Hola mundo</h1>` },
  ];

  const [pick, setPick] = React.useState(0);
  const l = LANGS[pick];

  return (
    <>
      <h1 className="step-title">El zoológico de los <span style={{color:"var(--mint-deep)"}}>lenguajes</span>.</h1>
      <p className="step-lede">
        Existen cientos. Para casi todo lo que vas a construir, unos 8-10 cubren el 95% del trabajo.
        Cada uno brilla en algo distinto. Haz clic para conocerlos:
      </p>

      <div className="row" style={{gap: 8, marginBottom: 18, flexWrap:"wrap"}}>
        {LANGS.map((lang, i) => (
          <button key={lang.name} className="btn"
            onClick={() => setPick(i)}
            style={{
              background: pick === i ? "var(--mint)" : "white",
              padding:"8px 12px", fontSize:13
            }}
          >{lang.emoji} {lang.name}</button>
        ))}
      </div>

      <div className="reveal" key={pick}>
        <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
          <div style={{flex:"1 1 360px"}}>
            <div style={{display:"flex", alignItems:"center", gap: 14, marginBottom: 10}}>
              <div style={{fontSize: 56, lineHeight: 1}}>{l.emoji}</div>
              <div>
                <div style={{fontSize: 28, fontWeight: 700, lineHeight: 1.1}}>{l.name}</div>
                <div className="muted" style={{fontSize:13, marginTop:2}}>{l.vibe}</div>
              </div>
            </div>
            <div style={{marginTop: 14}}>
              <div style={{fontWeight: 600, fontSize: 13, marginBottom: 8, color:"var(--ink-soft)"}}>SE USA PARA</div>
              <div className="row" style={{gap: 6, flexWrap: "wrap"}}>
                {l.uses.map(u => <span key={u} className="chip" style={{background:"var(--mint)"}}>{u}</span>)}
              </div>
            </div>
          </div>

          <div style={{flex:"1 1 320px", minWidth: 260}}>
            <div style={{fontWeight: 600, fontSize: 13, marginBottom: 8, color:"var(--ink-soft)"}}>"HOLA MUNDO" CON UNA FUNCIÓN</div>
            <div className="code-lined">
              <div className="header">
                <div className="dots"><span></span><span></span><span></span></div>
                <span className="mono">{l.name.toLowerCase()}.{l.name === "Python" ? "py" : l.name === "JavaScript" ? "js" : l.name === "TypeScript" ? "ts" : l.name === "SQL" ? "sql" : "txt"}</span>
              </div>
              <pre><SqlHighlight code={l.sample} /></pre>
            </div>
          </div>
        </div>
      </div>

      <div className="row" style={{marginTop: 22, gap: 18}}>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--lav)"}}>🤷</span>
          <div><b>"¿Cuál aprendo primero?"</b> JavaScript o Python son las mejores apuestas — fáciles, demandados, te dejan hacer de todo.</div>
        </div>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--mint)"}}>🔄</span>
          <div><b>Cambiar de lenguaje</b> es como aprender otro dialecto: cuesta menos que el primero. Lo importante es entender los <i>conceptos</i> (que vienen en el Curso 06).</div>
        </div>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--coral)"}}>⚠</span>
          <div><b>Hype vs realidad</b>: hay un lenguaje "nuevo y mejor" cada año. La mayoría desaparecen. Aprende uno bien antes de saltar.</div>
        </div>
      </div>
    </>
  );
}
window.FundStep3 = FundStep3;
