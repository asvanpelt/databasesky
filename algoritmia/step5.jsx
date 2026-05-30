// Algo · Step 5 — Bucles
function AlgoStep5(){
  const [n, setN] = React.useState(5);
  const [playing, setPlaying] = React.useState(false);
  const [tick, setTick] = React.useState(-1);

  // build the trace
  const trace = React.useMemo(() => {
    const t = [];
    let suma = 0;
    for (let i = 1; i <= n; i++){
      t.push({ i, sumaAntes: suma, sumaDespues: suma + i });
      suma += i;
    }
    return t;
  }, [n]);

  React.useEffect(() => {
    if (!playing) return;
    if (tick >= trace.length) { setPlaying(false); return; }
    const id = setTimeout(() => setTick(t => t + 1), 550);
    return () => clearTimeout(id);
  }, [playing, tick, trace.length]);

  const play = () => { setTick(0); setPlaying(true); };
  const reset = () => { setTick(-1); setPlaying(false); };

  const finalSum = trace[trace.length - 1]?.sumaDespues ?? 0;

  return (
    <>
      <h1 className="step-title">Bucles: cuando hay que <span style={{color:"var(--lav-deep)"}}>repetir</span>.</h1>
      <p className="step-lede">
        ¿Qué pasa cuando quieres hacer algo <b>muchas veces</b>? No vas a escribir 100 líneas iguales.
        Un <b>bucle</b> repite un bloque de código mientras se cumpla una condición, o un número fijo de veces.
      </p>

      <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
        <div style={{flex:"1 1 360px"}}>
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">sumar-hasta-n.pseudo</span></div>
            <pre><SqlHighlight code={`leer n
suma = 0

para i = 1 hasta n hacer
    suma = suma + i
fin para

escribir "Suma total:", suma`} /></pre>
          </div>

          <div className="callout" style={{marginTop: 14}}>
            <span className="ico" style={{background:"var(--lav)"}}>🔄</span>
            <div>
              <b>"para i = 1 hasta n"</b> repite <i>n</i> veces, donde <span className="mono">i</span> toma los valores 1, 2, 3...
              <br/><b>"mientras condición"</b> repite hasta que la condición sea falsa.
            </div>
          </div>
        </div>

        <div style={{flex:"1 1 360px"}}>
          <div style={{fontWeight: 700, fontSize: 14, marginBottom: 8}}>▶ Ver ejecución paso a paso</div>
          <div style={{background:"white", border:"3px solid var(--line)", borderRadius:"var(--r-md)", padding: 16, boxShadow:"var(--shadow)"}}>
            <div style={{display:"flex", alignItems:"center", gap: 10, marginBottom: 14}}>
              <span style={{fontFamily:"var(--mono)", fontSize: 13}}>n =</span>
              <input type="number" min="1" max="10" value={n}
                onChange={e => setN(Math.max(1, Math.min(10, +e.target.value || 1)))}
                style={{
                  width: 60, padding:"4px 8px",
                  fontFamily:"var(--mono)", fontSize:14, fontWeight: 700,
                  border:"2px solid var(--line)", borderRadius: 6,
                }}/>
              <div style={{flex:1}} />
              <button className="btn primary" onClick={play} disabled={playing}
                style={{padding:"4px 14px", fontSize: 13}}>{playing ? "..." : "▶ Ejecutar"}</button>
              <button className="btn" onClick={reset}
                style={{padding:"4px 12px", fontSize: 13}}>↺</button>
            </div>

            <div style={{display:"flex", gap: 10, marginBottom: 12}}>
              <Var lab="i" val={tick >= 0 && tick < trace.length ? trace[tick].i : "—"} />
              <Var lab="suma" val={
                tick < 0 ? "0" :
                tick >= trace.length ? finalSum :
                trace[tick].sumaDespues
              } col="var(--mint)" />
            </div>

            <div style={{maxHeight: 200, overflowY:"auto", border:"2px solid var(--line)", borderRadius: 8, padding: 8, background:"#fbf3df"}}>
              {trace.map((t, i) => (
                <div key={i} style={{
                  fontFamily:"var(--mono)", fontSize: 12,
                  padding: "3px 6px",
                  background: i === tick ? "var(--sun)" : "transparent",
                  borderRadius: 4,
                  opacity: tick >= 0 && i > tick ? .3 : 1,
                }}>
                  ▸ i={t.i}, suma: {t.sumaAntes} + {t.i} = <b>{t.sumaDespues}</b>
                </div>
              ))}
              {tick >= trace.length && (
                <div style={{marginTop: 8, padding: "6px 8px", background:"var(--mint)", border:"2px solid var(--line)", borderRadius: 6, fontWeight: 700, fontSize: 13}}>
                  ✓ Suma total: {finalSum}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="row" style={{marginTop: 22, gap: 14}}>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--lav)"}}>🔢</span>
          <div><b>"para" (for):</b> sabes cuántas veces — desde i=1 hasta i=n, una por persona en la lista, etc.</div>
        </div>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--mint)"}}>🌀</span>
          <div><b>"mientras" (while):</b> no sabes cuántas veces — repite hasta que se cumpla algo (ej: hasta que el usuario adivine el número).</div>
        </div>
        <div className="callout" style={{flex:"1 1 280px", background:"#ffe1db", borderColor:"var(--coral-deep)"}}>
          <span className="ico" style={{background:"var(--coral)"}}>⚠</span>
          <div><b>Bucle infinito:</b> si tu condición nunca se vuelve falsa, el programa nunca termina. ¡Asegúrate de avanzar!</div>
        </div>
      </div>
    </>
  );
}
window.AlgoStep5 = AlgoStep5;

function Var({ lab, val, col = "var(--sky)" }){
  return (
    <div style={{
      flex:1, padding: "8px 10px",
      background: col, border:"3px solid var(--line)",
      borderRadius: 10, textAlign:"center",
      boxShadow: "2px 2px 0 var(--line)"
    }}>
      <div style={{fontFamily:"var(--mono)", fontSize: 11, fontWeight: 700}}>{lab}</div>
      <div style={{fontFamily:"var(--mono)", fontSize: 18, fontWeight: 700, marginTop: 2}}>{val}</div>
    </div>
  );
}
