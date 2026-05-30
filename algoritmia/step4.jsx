// Algo · Step 4 — Condicionales
function AlgoStep4(){
  const [edad, setEdad] = React.useState(15);
  const [carnet, setCarnet] = React.useState(false);

  // step-by-step evaluation
  const checks = [
    { cond: `edad >= 18`, val: edad >= 18 },
    { cond: `tiene_carnet === true`, val: carnet },
    { cond: `edad >= 18 Y tiene_carnet`, val: edad >= 18 && carnet },
  ];

  const result = edad >= 18 && carnet ? "puede manejar 🚗" : edad >= 18 ? "le falta el carnet" : "es menor de edad";

  return (
    <>
      <h1 className="step-title">Condicionales: <span style={{color:"var(--sun-deep)"}}>si... entonces...</span></h1>
      <p className="step-lede">
        Los programas toman decisiones. <b>Si</b> se cumple una condición → <b>haz X</b>. Si no → <b>haz Y</b>.
        Es el principio de toda lógica: filtros, validaciones, niveles de juego, alertas, todo.
      </p>

      <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
        <div style={{flex:"1 1 320px"}}>
          <div style={{fontWeight: 700, marginBottom: 10, fontSize: 14}}>🎛 Ajusta las entradas</div>
          <div style={{background:"white", border:"3px solid var(--line)", borderRadius:"var(--r-md)", padding: 16, boxShadow:"var(--shadow)"}}>
            <label style={{display:"block", marginBottom: 14}}>
              <span style={{fontFamily:"var(--mono)", fontSize: 13, fontWeight: 700}}>edad =</span>{" "}
              <span style={{
                display:"inline-block", padding:"2px 10px",
                background:"var(--sun)", border:"2px solid var(--line)",
                borderRadius:6, fontFamily:"var(--mono)", fontWeight: 700, fontSize: 14, marginLeft: 6
              }}>{edad}</span>
              <input type="range" min="0" max="30" value={edad}
                onChange={e => setEdad(+e.target.value)}
                style={{width: "100%", marginTop: 8}}/>
            </label>
            <label style={{display:"flex", alignItems:"center", gap: 10, cursor:"pointer"}}>
              <input type="checkbox" checked={carnet} onChange={e => setCarnet(e.target.checked)}
                style={{width:18, height:18}}/>
              <span style={{fontFamily:"var(--mono)", fontSize: 13, fontWeight: 700}}>tiene_carnet = {carnet ? "verdadero" : "falso"}</span>
            </label>
          </div>

          <div style={{marginTop:14}}>
            <div style={{fontWeight: 700, fontSize: 13, marginBottom: 6}}>🔍 Evaluación paso a paso</div>
            {checks.map((c, i) => (
              <div key={i} style={{
                display:"flex", alignItems:"center", gap: 10,
                background: "white", border:"2.5px solid var(--line)",
                borderRadius: 10, padding: "8px 12px", marginBottom: 6,
                fontFamily:"var(--mono)", fontSize: 13,
              }}>
                <span style={{flex:1}}>{c.cond}</span>
                <span style={{
                  padding:"2px 10px", borderRadius: 4,
                  background: c.val ? "var(--mint)" : "var(--coral)",
                  border:"1.5px solid var(--line)", fontSize: 11, fontWeight: 700
                }}>{c.val ? "VERDADERO" : "FALSO"}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{flex:"1 1 360px"}}>
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">decidir.pseudo</span></div>
            <pre><SqlHighlight code={`si edad >= 18 entonces
    si tiene_carnet entonces
        escribir "puede manejar 🚗"
    sino
        escribir "le falta el carnet"
    fin si
sino
    escribir "es menor de edad"
fin si`} /></pre>
          </div>

          <div style={{marginTop: 14}}>
            <div style={{fontWeight: 700, fontSize: 13, marginBottom: 6}}>📺 Resultado</div>
            <div style={{
              background:"#1a1a30", color:"#7fe0b3",
              border:"3px solid var(--line)", borderRadius:"var(--r-md)",
              padding: 14, fontFamily:"var(--mono)", fontSize: 14,
              boxShadow:"var(--shadow)",
            }}>
              <span style={{opacity:.5}}>▸ </span>{result}
            </div>
          </div>
        </div>
      </div>

      <div className="row" style={{marginTop: 22, gap: 14}}>
        <Op sym="==" lab="es igual a" />
        <Op sym="!=" lab="es distinto" />
        <Op sym=">" lab="mayor que" />
        <Op sym="<" lab="menor que" />
        <Op sym=">=" lab="mayor o igual" />
        <Op sym="<=" lab="menor o igual" />
        <Op sym="Y" lab="ambas verdaderas" col="var(--mint)" />
        <Op sym="O" lab="al menos una" col="var(--sky)" />
        <Op sym="NO" lab="negación" col="var(--coral)" />
      </div>

      <div className="callout" style={{marginTop: 22, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
        <span className="ico">🔁</span>
        <div>
          <b>"si... sino si..."</b> permite múltiples ramas:{" "}
          <span className="mono">si nota &gt;= 9: "excelente"; sino si nota &gt;= 7: "aprobado"; sino: "recuperar"</span>.
        </div>
      </div>
    </>
  );
}
window.AlgoStep4 = AlgoStep4;

function Op({ sym, lab, col }){
  return (
    <div style={{
      flex:"1 1 140px", textAlign:"center",
      background:"white", border:"2.5px solid var(--line)",
      borderRadius:"var(--r-md)", padding: 12,
      boxShadow:"2px 2px 0 var(--line)"
    }}>
      <div style={{
        fontFamily:"var(--mono)", fontSize: 18, fontWeight: 700,
        background: col || "var(--sun)",
        border: "2px solid var(--line)", borderRadius: 6,
        padding: "3px 0", marginBottom: 6
      }}>{sym}</div>
      <div style={{fontSize: 12, color:"var(--ink-soft)"}}>{lab}</div>
    </div>
  );
}
