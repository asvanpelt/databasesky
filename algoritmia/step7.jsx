// Algo · Step 7 — Listas
function AlgoStep7(){
  const [op, setOp] = React.useState("recorrer");

  const code = {
    recorrer: `notas = [8.5, 7.0, 9.0, 6.5, 4.5]

para cada nota en notas hacer
    escribir nota
fin para`,
    contar: `notas = [8.5, 7.0, 9.0, 6.5, 4.5]
aprobados = 0

para cada nota en notas hacer
    si nota >= 7 entonces
        aprobados = aprobados + 1
    fin si
fin para

escribir aprobados, "alumnos aprobados"`,
    filtrar: `notas       = [8.5, 7.0, 9.0, 6.5, 4.5]
aprobados   = []   // lista vacía

para cada nota en notas hacer
    si nota >= 7 entonces
        agregar nota a aprobados
    fin si
fin para

escribir aprobados   // [8.5, 7.0, 9.0]`,
    promediar: `notas = [8.5, 7.0, 9.0, 6.5, 4.5]
suma  = 0

para cada nota en notas hacer
    suma = suma + nota
fin para

promedio = suma / longitud(notas)
escribir "Promedio:", promedio  // 7.1`,
  };

  const outputs = {
    recorrer: "8.5\n7.0\n9.0\n6.5\n4.5",
    contar: "3 alumnos aprobados",
    filtrar: "[8.5, 7.0, 9.0]",
    promediar: "Promedio: 7.1",
  };

  return (
    <>
      <h1 className="step-title">Listas: muchos datos del <span style={{color:"var(--coral-deep)"}}>mismo tipo</span> juntos.</h1>
      <p className="step-lede">
        Una <b>lista</b> (o "array") guarda varios valores bajo un mismo nombre:{" "}
        <span className="mono">notas = [8.5, 7.0, 9.0]</span>. Es la estructura más común en programación —
        y se combina genial con bucles para procesar todos los elementos.
      </p>

      {/* visual list */}
      <div style={{
        background: "white", border:"3px solid var(--line)", borderRadius:"var(--r-md)",
        padding: 18, boxShadow:"var(--shadow)", marginBottom: 18,
      }}>
        <div style={{fontFamily:"var(--mono)", fontSize: 13, fontWeight: 700, marginBottom: 10}}>notas =</div>
        <div style={{display:"flex", alignItems:"center", gap: 4, flexWrap:"wrap"}}>
          <span style={{fontFamily:"var(--mono)", fontSize: 24, fontWeight: 700}}>[</span>
          {[8.5, 7.0, 9.0, 6.5, 4.5].map((v, i) => (
            <div key={i} style={{position:"relative", padding: "0 6px"}}>
              <div style={{position:"absolute", top: -16, left: 0, right: 0, textAlign:"center", fontSize: 10, fontFamily:"var(--mono)", color:"var(--ink-soft)"}}>[{i}]</div>
              <div style={{
                padding: "8px 14px",
                background: i % 2 ? "var(--mint)" : "var(--sky)",
                border: "2.5px solid var(--line)", borderRadius: 8,
                fontFamily:"var(--mono)", fontSize: 16, fontWeight: 700,
                boxShadow:"2px 2px 0 var(--line)"
              }}>{v}</div>
            </div>
          ))}
          <span style={{fontFamily:"var(--mono)", fontSize: 24, fontWeight: 700}}>]</span>
          <span style={{marginLeft: 14, fontSize: 12, color:"var(--ink-soft)", fontFamily:"var(--mono)"}}>
            longitud = 5
          </span>
        </div>
      </div>

      <div className="row" style={{gap: 8, marginBottom: 18, flexWrap:"wrap"}}>
        {[
          ["recorrer",  "1. Recorrer todos"],
          ["contar",    "2. Contar"],
          ["filtrar",   "3. Filtrar"],
          ["promediar", "4. Promediar"],
        ].map(([k, l]) => (
          <button key={k} className="btn"
            onClick={() => setOp(k)}
            style={{
              background: op === k ? "var(--coral)" : "white",
              padding:"8px 14px", fontSize:13
            }}
          >{l}</button>
        ))}
      </div>

      <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
        <div style={{flex:"1 1 360px"}}>
          <div className="code-lined" key={op}>
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">{op}.pseudo</span></div>
            <pre><SqlHighlight code={code[op]} /></pre>
          </div>
        </div>
        <div style={{flex:"1 1 280px"}}>
          <div style={{fontWeight: 700, fontSize: 13, marginBottom: 8, color:"var(--ink-soft)"}}>📺 SALIDA</div>
          <div style={{
            background:"#1a1a30", color:"#7fe0b3",
            border:"3px solid var(--line)", borderRadius:"var(--r-md)",
            padding: 14, fontFamily:"var(--mono)", fontSize: 13, lineHeight: 1.6,
            boxShadow:"var(--shadow)", whiteSpace:"pre"
          }}>
            {outputs[op]}
          </div>

          <div className="callout" style={{marginTop: 14, background:"white"}}>
            <span className="ico" style={{background:"var(--coral)"}}>🪜</span>
            <div>
              <b>"para cada X en lista":</b> es la forma más común. La variable <span className="mono">X</span> toma
              el valor de cada elemento, uno por vez.
            </div>
          </div>
        </div>
      </div>

      <div className="callout" style={{marginTop: 22, background:"#ede2ff", borderColor:"var(--lav-deep)"}}>
        <span className="ico" style={{background:"var(--lav)"}}>🔗</span>
        <div>
          <b>¿Te suena familiar?</b> Los resultados de <span className="mono">SELECT</span> en SQL <i>son</i> listas.
          Cada fila es un elemento. En el Curso 07 vas a ver cómo recorrerlos desde código.
        </div>
      </div>
    </>
  );
}
window.AlgoStep7 = AlgoStep7;
