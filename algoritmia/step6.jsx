// Algo · Step 6 — Funciones
function AlgoStep6(){
  const [args, setArgs] = React.useState({ a: 8, b: 4 });
  const [example, setExample] = React.useState("promedio");

  const examples = {
    promedio: {
      code: `función promedio(a, b)
    suma = a + b
    retornar suma / 2
fin función

// usar la función
nota1 = leer
nota2 = leer
resultado = promedio(nota1, nota2)
escribir "Promedio:", resultado`,
      compute: ({ a, b }) => (a + b) / 2,
      label: "Promedio",
      inputs: [
        { k: "a", lab: "nota 1", min: 0, max: 10, step: 0.5 },
        { k: "b", lab: "nota 2", min: 0, max: 10, step: 0.5 },
      ],
    },
    saludar: {
      code: `función saludar(nombre)
    retornar "Hola " + nombre + " 👋"
fin función

// puedes llamarla las veces que quieras:
escribir saludar("Lucía")
escribir saludar("Mateo")
escribir saludar("Sofía")`,
      compute: ({ a }) => `"Hola ${a} 👋"`,
      label: "Saludar",
      inputs: [
        { k: "a", lab: "nombre", text: true, default: "Lucía" },
      ],
    },
    aprobado: {
      code: `función aprobado(nota)
    si nota >= 7 entonces
        retornar verdadero
    sino
        retornar falso
    fin si
fin función

escribir aprobado(8.5)   // verdadero
escribir aprobado(4.0)   // falso`,
      compute: ({ a }) => (a >= 7 ? "verdadero" : "falso"),
      label: "¿Aprobado?",
      inputs: [
        { k: "a", lab: "nota", min: 0, max: 10, step: 0.5 },
      ],
    },
  };

  const ex = examples[example];
  const result = ex.compute(args);

  return (
    <>
      <h1 className="step-title">Funciones: <span style={{color:"var(--mint-deep)"}}>pasos con nombre</span>, que reutilizas.</h1>
      <p className="step-lede">
        Una <b>función</b> es un mini-algoritmo con un nombre. Recibe <b>entradas</b> (parámetros), hace algo,
        y devuelve un <b>resultado</b>. La inventas una vez y la usas mil. Es el ladrillo de la programación moderna.
      </p>

      <div className="row" style={{gap: 8, marginBottom: 18, flexWrap:"wrap"}}>
        {Object.entries(examples).map(([k, v]) => (
          <button key={k} className="btn"
            onClick={() => { setExample(k); setArgs(k === "saludar" ? { a: "Lucía", b: "" } : { a: 8, b: 4 }); }}
            style={{
              background: example === k ? "var(--mint)" : "white",
              padding:"8px 14px", fontSize:14
            }}
          >{v.label}</button>
        ))}
      </div>

      <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
        <div style={{flex:"1 1 360px"}}>
          <div className="code-lined" key={example}>
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">{example}.pseudo</span></div>
            <pre><SqlHighlight code={ex.code} /></pre>
          </div>
        </div>

        <div style={{flex:"1 1 320px"}}>
          <div style={{fontWeight: 700, fontSize: 14, marginBottom: 8}}>🎛 Probar la función</div>
          <div style={{background:"white", border:"3px solid var(--line)", borderRadius:"var(--r-md)", padding: 16, boxShadow:"var(--shadow)"}}>
            {ex.inputs.map(inp => (
              <div key={inp.k} style={{marginBottom: 12}}>
                <label style={{fontFamily:"var(--mono)", fontSize: 13, fontWeight: 700}}>{inp.lab} = </label>
                {inp.text ? (
                  <input type="text" value={args[inp.k] || ""}
                    onChange={e => setArgs(a => ({ ...a, [inp.k]: e.target.value }))}
                    style={{
                      marginLeft: 6, padding:"4px 10px",
                      fontFamily:"var(--mono)", fontSize: 13,
                      border:"2px solid var(--line)", borderRadius: 6,
                    }}/>
                ) : (
                  <>
                    <span style={{
                      display:"inline-block", padding:"2px 10px", marginLeft: 6,
                      background:"var(--sun)", border:"2px solid var(--line)",
                      borderRadius: 6, fontFamily:"var(--mono)", fontWeight: 700
                    }}>{args[inp.k]}</span>
                    <input type="range" min={inp.min} max={inp.max} step={inp.step || 1}
                      value={args[inp.k]}
                      onChange={e => setArgs(a => ({ ...a, [inp.k]: +e.target.value }))}
                      style={{width: "100%", marginTop: 6}}/>
                  </>
                )}
              </div>
            ))}

            <div style={{
              padding: "10px 14px",
              background:"#1a1a30", color:"#7fe0b3",
              border:"3px solid var(--line)", borderRadius: 10,
              fontFamily:"var(--mono)", fontSize: 14,
              marginTop: 10,
            }}>
              <div style={{opacity: .5, fontSize: 11, marginBottom: 4}}>RESULTADO</div>
              ▸ {String(result)}
            </div>
          </div>
        </div>
      </div>

      <div className="row" style={{marginTop: 22, gap: 14}}>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--mint)"}}>📦</span>
          <div><b>Encapsula:</b> esconde los pasos. El usuario solo sabe "le doy X, me devuelve Y". Los detalles no le interesan.</div>
        </div>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--sky)"}}>♻️</span>
          <div><b>Reutilizable:</b> escribes la lógica del promedio una vez. Lo usas en 50 lugares de tu app.</div>
        </div>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--lav)"}}>🧪</span>
          <div><b>Testeable:</b> probar una función pequeña es fácil. Probar 1000 líneas mezcladas es una pesadilla.</div>
        </div>
      </div>

      <div className="callout" style={{marginTop: 14, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
        <span className="ico">🎓</span>
        <div>
          <b>Regla de oro:</b> una función debe hacer <b>una sola cosa, bien</b>. Si tu función tiene 200 líneas
          y hace 5 cosas, conviértela en 5 funciones que se llamen entre sí. Tu cerebro va a celebrarlo.
        </div>
      </div>
    </>
  );
}
window.AlgoStep6 = AlgoStep6;
