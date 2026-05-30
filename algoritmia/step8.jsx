// Algo · Step 8 — Complejidad básica
function AlgoStep8(){
  const [size, setSize] = React.useState(100);

  // operations counts for each complexity at given size
  const counts = {
    O1: 1,
    Olog: Math.ceil(Math.log2(size)),
    On: size,
    Onlog: size * Math.ceil(Math.log2(size)),
    On2: size * size,
  };

  const visualScale = (c) => Math.min(100, Math.max(0.5, (Math.log10(c + 1) / 5) * 100));

  const example = (k) => {
    if (size === 1) return "1 paso";
    return `${counts[k].toLocaleString()} pasos`;
  };

  return (
    <>
      <h1 className="step-title">Complejidad: <span style={{color:"var(--coral-deep)"}}>rápido</span> vs <span style={{color:"var(--mint-deep)"}}>lento</span>.</h1>
      <p className="step-lede">
        Hay infinitas formas de resolver un problema, pero algunas son brutalmente más rápidas. La <b>complejidad</b>
        mide cuánto crece el tiempo de un algoritmo cuando crece la cantidad de datos. <b>No memorices la teoría</b>:
        entiende el orden de magnitud y serás un mejor programador.
      </p>

      <div style={{background:"white", border:"3px solid var(--line)", borderRadius:"var(--r-md)", padding: 18, boxShadow:"var(--shadow)", marginBottom: 18}}>
        <div style={{display:"flex", alignItems:"center", gap: 12, marginBottom: 16, flexWrap:"wrap"}}>
          <span style={{fontWeight: 700, fontSize: 14}}>n =</span>
          <span style={{
            display:"inline-block", padding:"4px 14px",
            background:"var(--sun)", border:"2px solid var(--line)", borderRadius: 6,
            fontFamily:"var(--mono)", fontSize: 18, fontWeight: 700
          }}>{size.toLocaleString()}</span>
          <span style={{fontSize: 13, color:"var(--ink-soft)"}}>elementos</span>
          <input type="range" min="1" max="10000" step="1" value={size}
            onChange={e => setSize(+e.target.value)}
            style={{flex:1, minWidth: 200}}/>
        </div>

        <div className="col" style={{gap: 12}}>
          <ComplexityBar lab="O(1)" name="Constante" color="var(--mint)"
            example="acceder a lista[5]"
            ops={counts.O1} scale={visualScale(counts.O1)} display={example("O1")} />
          <ComplexityBar lab="O(log n)" name="Logarítmica" color="var(--sky)"
            example="búsqueda binaria"
            ops={counts.Olog} scale={visualScale(counts.Olog)} display={example("Olog")} />
          <ComplexityBar lab="O(n)" name="Lineal" color="var(--sun)"
            example="recorrer la lista una vez"
            ops={counts.On} scale={visualScale(counts.On)} display={example("On")} />
          <ComplexityBar lab="O(n log n)" name="Log-lineal" color="var(--lav)"
            example="ordenar (merge sort, quicksort)"
            ops={counts.Onlog} scale={visualScale(counts.Onlog)} display={example("Onlog")} />
          <ComplexityBar lab="O(n²)" name="Cuadrática" color="var(--coral)"
            example="comparar cada par (loops anidados)"
            ops={counts.On2} scale={visualScale(counts.On2)} display={example("On2")} />
        </div>
      </div>

      <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
        <div style={{flex:"1 1 360px"}}>
          <div style={{fontWeight: 700, fontSize: 14, marginBottom: 8}}>Ejemplo: buscar un alumno por nombre</div>
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">buscar.pseudo</span></div>
            <pre><SqlHighlight code={`// O(n) — Lineal: recorre toda la lista
función buscar(lista, nombre)
    para cada alumno en lista hacer
        si alumno.nombre == nombre entonces
            retornar alumno
        fin si
    fin para
    retornar nada
fin función`} /></pre>
          </div>
        </div>
        <div style={{flex:"1 1 360px"}}>
          <div style={{fontWeight: 700, fontSize: 14, marginBottom: 8}}>Mismo problema, en SQL</div>
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">query.sql</span></div>
            <pre><SqlHighlight code={`-- O(1) con un INDEX, O(n) sin él
SELECT * FROM alumnos
WHERE nombre = 'Lucía';`} /></pre>
          </div>
          <div className="callout" style={{marginTop: 14, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
            <span className="ico">🎯</span>
            <div>
              <b>Por eso SQL tiene <span className="mono">INDEX</span>:</b> en tablas grandes, sin índice una
              búsqueda es O(n) (lenta). Con índice, es casi O(1) (instantánea). Eso ya lo viste en el Curso 03.
            </div>
          </div>
        </div>
      </div>

      <div className="callout" style={{marginTop: 22, background:"#e0f7ec", borderColor:"var(--mint-deep)"}}>
        <span className="ico" style={{background:"var(--mint)"}}>🎓</span>
        <div>
          <b>Terminaste Algoritmia.</b> Sabes pensar en pasos, escribir pseudocódigo, usar variables, condicionales, bucles, funciones y listas, y entender por qué un algoritmo puede ser miles de veces más rápido que otro. Ahora vamos a juntarlo todo con SQL en el Curso 07.
        </div>
      </div>

      <div style={{textAlign:"center", marginTop: 22}}>
        <a href="conecta-codigo.html" className="btn primary"
          style={{textDecoration:"none", padding:"14px 28px", fontSize:16}}>
          Continuar al Curso 07 → Conecta código con tu base
        </a>
      </div>
    </>
  );
}
window.AlgoStep8 = AlgoStep8;

function ComplexityBar({ lab, name, color, example, ops, scale, display }){
  return (
    <div style={{display:"flex", alignItems:"center", gap: 10}}>
      <div style={{flex:"0 0 90px", textAlign:"right"}}>
        <div style={{fontFamily:"var(--mono)", fontSize: 14, fontWeight: 700}}>{lab}</div>
        <div style={{fontSize: 10, color:"var(--ink-soft)"}}>{name}</div>
      </div>
      <div style={{flex: 1, position:"relative"}}>
        <div style={{
          height: 22, borderRadius: 11,
          background: "#ece6d4", border:"2px solid var(--line)",
          overflow:"hidden", position:"relative",
        }}>
          <div style={{
            width: `${scale}%`, height: "100%",
            background: color,
            transition: "width .3s ease",
          }}></div>
          <div style={{
            position:"absolute", inset: 0,
            display:"flex", alignItems:"center", justifyContent:"center",
            fontSize: 11, fontFamily:"var(--mono)", fontWeight: 700,
            mixBlendMode:"multiply",
          }}>{display}</div>
        </div>
      </div>
      <div style={{flex:"0 0 200px", fontSize: 11, color:"var(--ink-soft)", fontStyle:"italic"}}>
        ej: {example}
      </div>
    </div>
  );
}
