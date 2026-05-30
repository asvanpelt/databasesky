// Algo · Step 2 — Pseudocódigo y diagramas
function AlgoStep2(){
  const [view, setView] = React.useState("pseudo");

  return (
    <>
      <h1 className="step-title">Dos formas de escribir algoritmos: <span style={{color:"var(--mint-deep)"}}>pseudocódigo</span> y <span style={{color:"var(--lav-deep)"}}>diagramas</span>.</h1>
      <p className="step-lede">
        Antes de escribir código real, los programadores anotan sus ideas en <b>pseudocódigo</b>
        (medio palabra, medio código) o <b>diagramas de flujo</b> (cajas y flechas).
        Es la forma de pensar en limpio antes de pelear con la sintaxis.
      </p>

      <div className="row" style={{gap: 8, marginBottom: 18}}>
        <button className="btn"
          onClick={() => setView("pseudo")}
          style={{background: view === "pseudo" ? "var(--mint)" : "white", padding:"8px 16px", fontSize: 14}}
        >📝 Pseudocódigo</button>
        <button className="btn"
          onClick={() => setView("flow")}
          style={{background: view === "flow" ? "var(--lav)" : "white", padding:"8px 16px", fontSize: 14}}
        >🗺️ Diagrama de flujo</button>
      </div>

      {view === "pseudo" && (
        <div className="reveal">
          <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
            <div style={{flex:"1 1 360px"}}>
              <div className="code-lined">
                <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">aprobar-alumno.pseudo</span></div>
                <pre><SqlHighlight code={`leer nombre
leer nota

si nota >= 7 entonces
    escribir nombre, "está aprobado ✓"
sino
    escribir nombre, "tiene que recuperar ✗"
fin si`} /></pre>
              </div>
            </div>
            <div style={{flex:"1 1 300px"}}>
              <div className="callout">
                <span className="ico" style={{background:"var(--mint)"}}>📝</span>
                <div>
                  <b>Pseudocódigo</b> = código falso. Usa palabras del idioma + estructura tipo programa.
                  Lo entiende cualquier humano, no lo entiende ninguna computadora — pero traducirlo a JavaScript
                  o Python es cuestión de minutos.
                </div>
              </div>
              <div className="callout" style={{marginTop:14}}>
                <span className="ico" style={{background:"var(--sun)"}}>💡</span>
                <div>
                  <b>Palabras clave</b> que verás siempre: <span className="mono">leer / escribir / si / sino /
                  mientras / para / función / retornar</span>. Cada lenguaje tiene su nombre pero los conceptos son los mismos.
                </div>
              </div>
            </div>
          </div>

          <div style={{marginTop: 18, fontWeight: 700, fontSize: 14}}>Mismo algoritmo en lenguajes reales</div>
          <div className="row" style={{marginTop: 10, gap: 14}}>
            <div className="code-lined" style={{flex:"1 1 320px"}}>
              <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">JavaScript</span></div>
              <pre><SqlHighlight code={`const nombre = "Lucía";
const nota = 8;

if (nota >= 7) {
  console.log(nombre + " está aprobado ✓");
} else {
  console.log(nombre + " tiene que recuperar ✗");
}`} /></pre>
            </div>
            <div className="code-lined" style={{flex:"1 1 320px"}}>
              <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">Python</span></div>
              <pre><SqlHighlight code={`nombre = "Lucía"
nota = 8

if nota >= 7:
    print(nombre + " está aprobado ✓")
else:
    print(nombre + " tiene que recuperar ✗")`} /></pre>
            </div>
          </div>
        </div>
      )}

      {view === "flow" && (
        <div className="reveal">
          <div style={{
            background: "white", border:"3px solid var(--line)",
            borderRadius: "var(--r-md)", boxShadow: "var(--shadow)",
            padding: 30, textAlign: "center",
          }}>
            {/* Start */}
            <FlowOval color="var(--mint)">INICIO</FlowOval>
            <FlowArrow />
            {/* Input */}
            <FlowParallelogram>leer nota</FlowParallelogram>
            <FlowArrow />
            {/* Decision */}
            <FlowDiamond>nota ≥ 7 ?</FlowDiamond>
            {/* Branches */}
            <div style={{display:"flex", justifyContent:"center", gap: 60, marginTop: 8, marginBottom: 8}}>
              <div style={{textAlign:"center"}}>
                <div style={{fontFamily:"var(--mono)", color:"var(--mint-deep)", fontWeight:700, fontSize: 13}}>SÍ ↓</div>
              </div>
              <div style={{textAlign:"center"}}>
                <div style={{fontFamily:"var(--mono)", color:"var(--coral-deep)", fontWeight:700, fontSize: 13}}>NO ↓</div>
              </div>
            </div>
            <div style={{display:"flex", justifyContent:"center", gap: 30}}>
              <FlowRect color="var(--mint)">escribir "aprobado ✓"</FlowRect>
              <FlowRect color="var(--coral)">escribir "recuperar ✗"</FlowRect>
            </div>
            <FlowArrow />
            <FlowOval color="var(--coral)">FIN</FlowOval>
          </div>

          <div className="row" style={{marginTop: 22, gap: 14}}>
            <Shape sh="oval" lab="Inicio / Fin" col="var(--mint)" />
            <Shape sh="rect" lab="Acción / proceso" col="var(--sky)" />
            <Shape sh="diamond" lab="Decisión (si/no)" col="var(--sun)" />
            <Shape sh="parallelogram" lab="Entrada / salida" col="var(--lav)" />
          </div>
        </div>
      )}

      <div className="callout" style={{marginTop: 22, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
        <span className="ico">🎓</span>
        <div>
          <b>¿Cuál usar?</b> Los dos son válidos. Pseudocódigo es más rápido y se transforma fácil en código.
          Diagramas son geniales para explicar a otros o ver el flujo completo de un vistazo.
        </div>
      </div>
    </>
  );
}
window.AlgoStep2 = AlgoStep2;

function FlowOval({ color, children }){
  return <div style={{
    display:"inline-block", padding:"10px 28px",
    background: color, border:"3px solid var(--line)", borderRadius: 999,
    fontWeight: 700, fontSize: 14, boxShadow: "3px 3px 0 var(--line)",
  }}>{children}</div>;
}
function FlowRect({ color, children }){
  return <div style={{
    display:"inline-block", padding:"10px 18px",
    background: color, border:"3px solid var(--line)", borderRadius: 10,
    fontFamily: "var(--mono)", fontSize: 13, fontWeight: 600, boxShadow: "3px 3px 0 var(--line)",
  }}>{children}</div>;
}
function FlowDiamond({ children }){
  return <div style={{
    display:"inline-block",
    padding: "14px 28px", background: "var(--sun)",
    transform: "rotate(45deg)", border:"3px solid var(--line)",
    boxShadow: "3px 3px 0 var(--line)",
    margin: "10px 0",
  }}>
    <div style={{transform:"rotate(-45deg)", fontFamily:"var(--mono)", fontSize: 13, fontWeight: 600}}>{children}</div>
  </div>;
}
function FlowParallelogram({ children }){
  return <div style={{
    display:"inline-block",
    padding: "10px 28px",
    background: "var(--lav)",
    transform: "skewX(-20deg)",
    border:"3px solid var(--line)",
    boxShadow: "3px 3px 0 var(--line)",
  }}>
    <div style={{transform: "skewX(20deg)", fontFamily:"var(--mono)", fontSize: 13, fontWeight: 600}}>{children}</div>
  </div>;
}
function FlowArrow(){
  return <div style={{padding: "6px 0", fontSize: 24, fontWeight: 700}}>↓</div>;
}
function Shape({ sh, lab, col }){
  const body = sh === "oval" ? <FlowOval color={col}>...</FlowOval>
            : sh === "rect" ? <FlowRect color={col}>...</FlowRect>
            : sh === "diamond" ? <FlowDiamond>...</FlowDiamond>
            : <FlowParallelogram>...</FlowParallelogram>;
  return (
    <div style={{flex:"1 1 180px", textAlign:"center", padding: 12, background:"white", border:"2px solid var(--line)", borderRadius: 10}}>
      <div style={{transform:"scale(.8)"}}>{body}</div>
      <div style={{marginTop: 6, fontSize: 12, fontWeight: 700}}>{lab}</div>
    </div>
  );
}
