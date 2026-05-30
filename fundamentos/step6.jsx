// Fund · Step 6 — ¿Por qué SQLite no nos basta para distribuir?
function FundStep6(){
  const [scenario, setScenario] = React.useState(0);

  const scenarios = [
    {
      title: "Solo tú, en tu compu",
      arrow: "✓",
      verdict: "ok",
      desc: "Una app de notas para ti. El archivo .sqlite vive junto al programa.",
      diagram: "user"
    },
    {
      title: "Tú compartes el .sqlite con un amigo",
      arrow: "?",
      verdict: "tricky",
      desc: "Le pasas el archivo. Él edita. Te lo manda de vuelta. Tú habías editado también... ¿qué cambio gana?",
      diagram: "two-copies"
    },
    {
      title: "100 padres usan la app del colegio",
      arrow: "✗",
      verdict: "broken",
      desc: "Cada padre tendría su propio archivo. ¡No comparten datos! El director no ve nada. ¡Caos!",
      diagram: "many-isolated"
    },
    {
      title: "Solución: BD centralizada en un servidor",
      arrow: "✓",
      verdict: "ok",
      desc: "Una sola BD en un servidor. Todos los celulares le piden datos. Todos ven lo mismo. Esto es el modelo cliente-servidor.",
      diagram: "centralized"
    },
  ];

  const s = scenarios[scenario];

  return (
    <>
      <h1 className="step-title">El gran problema: <span style={{color:"var(--coral-deep)"}}>distribuir</span>.</h1>
      <p className="step-lede">
        El esquema que hicimos en el Curso 03 está perfecto. Pero si quisiéramos hacer la app real del colegio
        usando solo SQLite, nos chocaríamos contra una pared. Veamos por qué con 4 escenarios:
      </p>

      <div className="row" style={{gap: 8, marginBottom: 18, flexWrap:"wrap"}}>
        {scenarios.map((sc, i) => (
          <button key={i} className="btn"
            onClick={() => setScenario(i)}
            style={{
              background: scenario === i ? "var(--coral)" : "white",
              padding:"8px 14px", fontSize:13,
              flex:"1 1 200px", textAlign:"left"
            }}
          >{i+1}. {sc.title}</button>
        ))}
      </div>

      <div className="reveal" key={scenario}>
        <div className="callout" style={{
          background: s.verdict === "ok" ? "#e0f7ec" : s.verdict === "broken" ? "#ffe1db" : "#fff5d6",
          borderColor: s.verdict === "ok" ? "var(--mint-deep)" : s.verdict === "broken" ? "var(--coral-deep)" : "var(--sun-deep)",
          fontSize: 16,
        }}>
          <span className="ico" style={{
            background: s.verdict === "ok" ? "var(--mint)" : s.verdict === "broken" ? "var(--coral)" : "var(--sun)",
            fontSize: 22, width: 40, height: 40,
          }}>{s.arrow}</span>
          <div>
            <div style={{fontWeight: 700, fontSize: 18, marginBottom: 4}}>{s.title}</div>
            <div style={{fontSize: 15, lineHeight: 1.5}}>{s.desc}</div>
          </div>
        </div>

        {/* visual scenario */}
        <div style={{
          padding: 24, marginTop: 18,
          background: "white", border:"3px solid var(--line)",
          borderRadius:"var(--r-md)", boxShadow:"var(--shadow)",
          textAlign:"center", fontFamily:"var(--mono)", fontSize:13
        }}>
          {s.diagram === "user" && (
            <div>
              <div style={{fontSize:54}}>👤</div>
              <div style={{margin:"8px 0", fontSize:30}}>↕</div>
              <div style={{display:"inline-block", padding:"8px 16px", background:"var(--sky)", border:"3px solid var(--line)", borderRadius:10}}>📄 notas.sqlite</div>
            </div>
          )}
          {s.diagram === "two-copies" && (
            <div style={{display:"flex", justifyContent:"center", gap: 40, alignItems:"center"}}>
              <div>
                <div style={{fontSize:46}}>👩</div>
                <div style={{margin:"6px 0", fontSize:24}}>↕</div>
                <div style={{display:"inline-block", padding:"8px 16px", background:"var(--sky)", border:"3px solid var(--line)", borderRadius:10}}>notas_v1.sqlite</div>
              </div>
              <div style={{fontSize:32, color:"var(--coral-deep)"}}>↔️</div>
              <div>
                <div style={{fontSize:46}}>👨</div>
                <div style={{margin:"6px 0", fontSize:24}}>↕</div>
                <div style={{display:"inline-block", padding:"8px 16px", background:"var(--sky)", border:"3px solid var(--line)", borderRadius:10}}>notas_v2.sqlite</div>
              </div>
            </div>
          )}
          {s.diagram === "many-isolated" && (
            <div style={{display:"grid", gridTemplateColumns:"repeat(5, 1fr)", gap:14, alignItems:"start"}}>
              {[0,1,2,3,4].map(i => (
                <div key={i}>
                  <div style={{fontSize:30}}>👤</div>
                  <div style={{fontSize:12, marginTop:2}}>↕</div>
                  <div style={{fontSize:10, padding:"4px 6px", background:"var(--sky)", border:"2px solid var(--line)", borderRadius:6, marginTop:2}}>db_{i+1}.sqlite</div>
                </div>
              ))}
              <div style={{gridColumn:"1 / -1", marginTop:14, fontSize:14, color:"var(--coral-deep)", fontWeight:700}}>
                Cada usuario tiene su propio archivo. ❌ Nada se comparte.
              </div>
            </div>
          )}
          {s.diagram === "centralized" && (
            <div>
              <div style={{display:"flex", justifyContent:"center", gap: 30, marginBottom:18}}>
                <div style={{fontSize:34}}>👩</div>
                <div style={{fontSize:34}}>👨</div>
                <div style={{fontSize:34}}>👧</div>
                <div style={{fontSize:34}}>👦</div>
              </div>
              <div style={{fontSize:24, marginBottom:8}}>↘ ↘ ↙ ↙</div>
              <div style={{display:"inline-block", padding:"14px 28px", background:"var(--mint)", border:"3px solid var(--line)", borderRadius:12, fontSize:14, fontWeight:700}}>
                🖧 Servidor + base PostgreSQL
              </div>
              <div style={{marginTop:14, fontSize:13, color:"var(--ink-soft)"}}>
                Todos hablan con la misma base. Cada cambio lo ve todo el mundo.
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="row" style={{marginTop: 22, gap: 18}}>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--sky)"}}>📁</span>
          <div><b>SQLite = un archivo</b>. Y un archivo solo puede vivir bien en un lugar a la vez. Si lo copias, los datos divergen.</div>
        </div>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--mint)"}}>🌐</span>
          <div><b>Base centralizada</b> (PostgreSQL, MySQL, MongoDB...) vive en <b>un servidor</b>. Todos los clientes le piden datos.</div>
        </div>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--coral)"}}>🚧</span>
          <div><b>Pero:</b> montar un servidor, dominio, seguridad, backups… es trabajo. ¿Hay un atajo? Sí. <b>Spoiler: Supabase</b> (Paso 8).</div>
        </div>
      </div>
    </>
  );
}
window.FundStep6 = FundStep6;
