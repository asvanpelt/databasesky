// Fund · Step 5 — Tipos de bases de datos
function FundStep5(){
  const [filter, setFilter] = React.useState("all");
  const DBs = [
    { name:"SQLite",     kind:"relacional",  cls:"sky",  emoji:"💾",
      blurb:"Un archivo. Sin servidor. Lo que vimos. Excelente para apps locales.",
      uses:["apps locales", "móvil (interno)", "prototipos", "tests"],
      scale:"baja" },
    { name:"PostgreSQL", kind:"relacional",  cls:"sky",  emoji:"🐘",
      blurb:"El SQL profesional. Open-source, robusto, lleno de superpoderes (JSON, geo, full-text).",
      uses:["apps web y móviles", "datos complejos", "fintech"],
      scale:"muy alta" },
    { name:"MySQL",      kind:"relacional",  cls:"sky",  emoji:"🐬",
      blurb:"Muy popular. Detrás de WordPress y mucho de la web tradicional. Confiable.",
      uses:["web clásica", "e-commerce", "blogs"],
      scale:"alta" },
    { name:"MS SQL Server", kind:"relacional", cls:"sky", emoji:"🟦",
      blurb:"De Microsoft. Estándar en empresas grandes con stack .NET.",
      uses:["empresarial", "ERPs", "bancos"],
      scale:"alta" },
    { name:"Oracle",     kind:"relacional",  cls:"sky",  emoji:"🅾️",
      blurb:"El abuelo poderoso. Caro, pero corre lo más crítico del mundo.",
      uses:["banca", "gobierno", "core empresarial"],
      scale:"muy alta" },

    { name:"MongoDB",    kind:"documental",  cls:"mint", emoji:"🍃",
      blurb:"Guarda 'documentos' JSON, no tablas. Flexible para datos que cambian de forma.",
      uses:["catálogos", "contenidos", "perfiles"],
      scale:"alta" },
    { name:"Firestore",  kind:"documental",  cls:"mint", emoji:"🔥",
      blurb:"De Google Firebase. Tiempo real, sin servidor. Muy fácil para móvil.",
      uses:["chat", "tiempo real", "MVPs móviles"],
      scale:"alta" },

    { name:"Redis",      kind:"clave-valor", cls:"coral",emoji:"🟥",
      blurb:"Vive en memoria — rapidísimo. Lo usan como caché y para colas.",
      uses:["caché", "sesiones", "rankings"],
      scale:"altísima" },

    { name:"Neo4j",      kind:"grafos",      cls:"lav",  emoji:"🕸️",
      blurb:"Modela relaciones complejas (redes sociales, recomendaciones).",
      uses:["redes sociales", "fraude", "recomendaciones"],
      scale:"alta" },

    { name:"InfluxDB",   kind:"series temp", cls:"sun",  emoji:"📈",
      blurb:"Optimizada para datos con timestamp (sensores, métricas).",
      uses:["IoT", "monitoring", "finanzas"],
      scale:"alta" },

    { name:"Elasticsearch", kind:"búsqueda", cls:"rose",  emoji:"🔍",
      blurb:"Hecha para buscar texto rápido como Google.",
      uses:["buscadores", "logs", "e-commerce search"],
      scale:"alta" },
  ];

  const KINDS = [
    { k:"all",         lab:"Todas",        col:"var(--ink)" },
    { k:"relacional",  lab:"Relacionales (SQL)", col:"var(--sky)" },
    { k:"documental",  lab:"Documental (NoSQL)", col:"var(--mint)" },
    { k:"clave-valor", lab:"Clave-valor",   col:"var(--coral)" },
    { k:"grafos",      lab:"Grafos",        col:"var(--lav)" },
    { k:"series temp", lab:"Series temporales", col:"var(--sun)" },
    { k:"búsqueda",    lab:"Búsqueda",      col:"var(--rose)" },
  ];

  const filtered = filter === "all" ? DBs : DBs.filter(d => d.kind === filter);

  return (
    <>
      <h1 className="step-title">No todas las bases son <span style={{color:"var(--sky-deep)"}}>iguales</span>.</h1>
      <p className="step-lede">
        SQL no es la única forma. Hay bases para distintos problemas: tablas, documentos, claves-valor,
        grafos, series temporales… Pero <b>las relacionales (SQL) siguen siendo el 80% de los casos</b>{" "}
        en cualquier app moderna. Por eso aprendiste SQL primero.
      </p>

      <div className="row" style={{gap: 8, marginBottom: 18, flexWrap:"wrap"}}>
        {KINDS.map(k => (
          <button key={k.k} className="btn"
            onClick={() => setFilter(k.k)}
            style={{
              background: filter === k.k ? k.col : "white",
              color: filter === k.k && k.k === "all" ? "white" : "var(--ink)",
              padding:"6px 12px", fontSize:13
            }}
          >{k.lab}</button>
        ))}
      </div>

      <div className="row" style={{gap: 14, flexWrap:"wrap"}}>
        {filtered.map(db => (
          <div key={db.name} className="reveal" style={{
            flex:"1 1 240px",
            background: `var(--${db.cls === "sky" || db.cls === "mint" || db.cls === "coral" || db.cls === "lav" || db.cls === "sun" || db.cls === "rose" ? db.cls : "sky"})`,
            border: "3px solid var(--line)", borderRadius: "var(--r-md)",
            padding: 14,
            boxShadow: "var(--shadow)",
          }}>
            <div style={{display:"flex", alignItems:"center", gap: 10, marginBottom: 6}}>
              <div style={{fontSize: 30}}>{db.emoji}</div>
              <div>
                <div style={{fontWeight: 700, fontSize: 18, lineHeight: 1.1}}>{db.name}</div>
                <div className="mono" style={{fontSize: 11, opacity: .7}}>{db.kind}</div>
              </div>
            </div>
            <div style={{fontSize: 13, lineHeight: 1.4, marginBottom: 8}}>{db.blurb}</div>
            <div style={{display:"flex", flexWrap:"wrap", gap: 4, marginTop: 6}}>
              {db.uses.map(u => (
                <span key={u} style={{
                  fontFamily:"var(--mono)", fontSize: 10,
                  background:"rgba(255,255,255,.6)",
                  border:"1px solid rgba(0,0,0,.15)",
                  padding: "2px 6px", borderRadius: 999
                }}>{u}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="row" style={{marginTop: 22, gap: 18}}>
        <div className="callout" style={{flex:"1 1 320px", background:"#dff0ff", borderColor:"var(--sky-deep)"}}>
          <span className="ico" style={{background:"var(--sky)"}}>📊</span>
          <div>
            <b>Las relacionales</b> (PostgreSQL, MySQL, SQLite…) son tu caballo de batalla: estructura clara,
            consistencia, integridad referencial, SQL como idioma común. <b>Empieza por aquí siempre.</b>
          </div>
        </div>
        <div className="callout" style={{flex:"1 1 320px", background:"#e0f7ec", borderColor:"var(--mint-deep)"}}>
          <span className="ico" style={{background:"var(--mint)"}}>🌿</span>
          <div>
            <b>NoSQL</b> (MongoDB, Firestore, Redis…) brilla cuando los datos cambian mucho de forma o
            necesitas mucha velocidad. Lo usas <i>además</i> de la relacional, no en lugar de.
          </div>
        </div>
      </div>

      <div className="callout" style={{marginTop: 14, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
        <span className="ico">🎯</span>
        <div>
          <b>Spoiler para el próximo paso:</b> de toda esta lista, casi ninguna se puede usar como
          <span className="mono"> archivo.sqlite</span> al que cada usuario "abre desde su compu".
          ¿Por qué? Vamos a ver.
        </div>
      </div>
    </>
  );
}
window.FundStep5 = FundStep5;
