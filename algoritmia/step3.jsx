// Algo · Step 3 — Variables y tipos
function AlgoStep3(){
  const [snippet, setSnippet] = React.useState(0);
  const snippets = [
    {
      lab: "Asignar y cambiar",
      code: `nombre = "Lucía"
edad   = 9
escribir nombre, "tiene", edad, "años"

edad = 10
escribir "Ahora tiene", edad, "años"`,
      output: ["Lucía tiene 9 años", "Ahora tiene 10 años"],
      note: "Las variables son cajas con nombre. Pueden cambiar su contenido en cualquier momento (por eso se llaman 'variables', no 'constantes').",
    },
    {
      lab: "Operaciones",
      code: `precio   = 100
descuento = 0.20
final    = precio - (precio * descuento)
escribir "Precio final:", final`,
      output: ["Precio final: 80"],
      note: "Las variables guardan números, texto, sí/no, listas... Y se combinan con operadores (+, -, *, /).",
    },
    {
      lab: "Texto (concatenar)",
      code: `nombre  = "Mateo"
saludo  = "Hola " + nombre + " 👋"
escribir saludo`,
      output: ["Hola Mateo 👋"],
      note: "Con texto, el + significa 'pegar/concatenar' — no sumar.",
    },
    {
      lab: "Booleanos (sí/no)",
      code: `es_mayor    = edad >= 18
tiene_carnet = falso
puede_manejar = es_mayor y tiene_carnet
escribir puede_manejar`,
      output: ["falso"],
      note: "Los booleanos (verdadero/falso) son la base de los condicionales. Los operadores 'y', 'o', 'no' los combinan.",
    },
  ];

  const s = snippets[snippet];

  return (
    <>
      <h1 className="step-title">Variables: <span style={{color:"var(--sky-deep)"}}>cajas</span> donde guardas cosas.</h1>
      <p className="step-lede">
        Una <b>variable</b> es un nombre que apunta a un valor. Como una cajita con etiqueta:
        <span className="mono"> edad = 9</span> significa "guarda el 9 en una caja llamada edad". Después puedes
        usar <span className="mono">edad</span> en cualquier lado, y SQL la reemplaza por su valor.
      </p>

      <div className="row" style={{gap: 14, marginBottom: 18}}>
        <Box lab="nombre" val='"Lucía"' tipo="texto" col="sky" />
        <Box lab="edad" val="9" tipo="número" col="mint" />
        <Box lab="es_mayor" val="falso" tipo="booleano" col="coral" />
        <Box lab="materias" val="[Mate, Lengua]" tipo="lista" col="lav" />
      </div>

      <div className="row" style={{gap: 8, marginBottom: 14, flexWrap:"wrap"}}>
        {snippets.map((sn, i) => (
          <button key={i} className="btn"
            onClick={() => setSnippet(i)}
            style={{
              background: snippet === i ? "var(--sky)" : "white",
              padding:"6px 12px", fontSize:13
            }}
          >{i+1}. {sn.lab}</button>
        ))}
      </div>

      <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
        <div style={{flex:"1 1 380px"}}>
          <div className="code-lined" key={snippet}>
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">pseudocodigo</span></div>
            <pre><SqlHighlight code={s.code} /></pre>
          </div>
        </div>
        <div style={{flex:"1 1 280px"}}>
          <div style={{fontWeight: 700, fontSize: 13, marginBottom: 8, color:"var(--ink-soft)", textTransform:"uppercase", letterSpacing:".04em"}}>
            📺 Salida en pantalla
          </div>
          <div style={{
            background:"#1a1a30", color:"#7fe0b3",
            border:"3px solid var(--line)", borderRadius:"var(--r-md)",
            padding: 14, fontFamily:"var(--mono)", fontSize: 13,
            boxShadow:"var(--shadow)", minHeight: 80
          }}>
            {s.output.map((line, i) => (
              <div key={i} style={{animationDelay: `${i*0.15}s`}} className="reveal">
                <span style={{opacity:.5}}>▸ </span>{line}
              </div>
            ))}
          </div>

          <div className="callout" style={{marginTop:14, background:"white"}}>
            <span className="ico" style={{background:"var(--sky)"}}>💡</span>
            <div style={{fontSize: 14}}>{s.note}</div>
          </div>
        </div>
      </div>

      <div className="callout" style={{marginTop: 22, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
        <span className="ico">📛</span>
        <div>
          <b>Nombres de variables:</b> usa nombres claros. <span className="mono">edad</span> es mejor que <span className="mono">e</span>.{" "}
          <span className="mono">precio_total</span> es mejor que <span className="mono">pt</span>. Tu yo futuro te lo va a agradecer.
        </div>
      </div>
    </>
  );
}
window.AlgoStep3 = AlgoStep3;

function Box({ lab, val, tipo, col }){
  return (
    <div style={{
      flex:"1 1 160px",
      background:`var(--${col})`, border:"3px solid var(--line)",
      borderRadius:"var(--r-md)", padding: 14, boxShadow:"var(--shadow)",
      textAlign:"center",
    }}>
      <div style={{fontFamily:"var(--mono)", fontSize: 13, fontWeight: 700}}>{lab}</div>
      <div style={{
        background:"white", border:"2px solid var(--line)",
        borderRadius: 8, padding: "8px 12px", margin:"8px 0",
        fontFamily:"var(--mono)", fontSize: 14, fontWeight: 700
      }}>{val}</div>
      <div style={{fontSize: 11, opacity: .7}}>{tipo}</div>
    </div>
  );
}
