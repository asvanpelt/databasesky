// Fund · Step 1 — Lenguaje, programa, app
function FundStep1(){
  const [hi, setHi] = React.useState("idioma");

  return (
    <>
      <h1 className="step-title">Tres palabras que se confunden: <span style={{color:"var(--sky-deep)"}}>lenguaje</span>, <span style={{color:"var(--mint-deep)"}}>programa</span>, <span style={{color:"var(--coral-deep)"}}>app</span>.</h1>
      <p className="step-lede">
        Suenan parecido, pero significan cosas distintas — y entenderlas te ahorra meses de confusión.
        Es como cocinar: tienes el <b>idioma</b> con el que está escrita la receta, la <b>receta misma</b>
        y el <b>plato terminado</b> en la mesa.
      </p>

      <div className="row" style={{gap: 14, marginBottom: 18}}>
        <div className="dt-card sky" style={{flex:"1 1 240px", cursor:"pointer"}} onClick={() => setHi("idioma")}>
          <div style={{fontSize: 28}}>🗣️</div>
          <div className="lab">Lenguaje</div>
          <div className="ex">JavaScript · Python · Java · …</div>
          <div style={{marginTop: 8, fontSize: 13, lineHeight: 1.45}}>
            Las <b>reglas y palabras</b> con las que se escribe. Como el idioma "español": no es un libro,
            no es una historia — es el conjunto de reglas que permiten escribir cualquier libro.
          </div>
        </div>

        <div className="dt-card mint" style={{flex:"1 1 240px", cursor:"pointer"}} onClick={() => setHi("programa")}>
          <div style={{fontSize: 28}}>📜</div>
          <div className="lab">Programa</div>
          <div className="ex">archivo.js · script.py</div>
          <div style={{marginTop: 8, fontSize: 13, lineHeight: 1.45}}>
            Una <b>receta concreta</b> escrita en algún lenguaje. Cumple un propósito: ordenar fotos,
            mandar emails, calcular impuestos. Es código en uno o varios archivos.
          </div>
        </div>

        <div className="dt-card coral" style={{flex:"1 1 240px", cursor:"pointer"}} onClick={() => setHi("app")}>
          <div style={{fontSize: 28}}>📱</div>
          <div className="lab">App (aplicación)</div>
          <div className="ex">WhatsApp · Spotify · Notion</div>
          <div style={{marginTop: 8, fontSize: 13, lineHeight: 1.45}}>
            Un programa <b>empaquetado y listo para usar</b> por personas, con interfaz, ícono, instalable,
            distribuible. La app es el "producto final".
          </div>
        </div>
      </div>

      <div className="callout reveal" key={hi}>
        <span className="ico" style={{
          background: hi === "idioma" ? "var(--sky)" : hi === "programa" ? "var(--mint)" : "var(--coral)"
        }}>📝</span>
        <div>
          {hi === "idioma" && <>
            <b>Analogía:</b> el español es <i>un lenguaje</i>. No es ni una receta ni un plato.
            Hay millones de cosas que puedes escribir <i>en</i> español. JavaScript es lo mismo: un idioma
            con el que puedes escribir millones de programas distintos.
          </>}
          {hi === "programa" && <>
            <b>Analogía:</b> "Bizcochuelo de la abuela" es <i>una receta</i> — pasos escritos en español.
            <span className="mono"> calcular_iva.py</span> es un programa: pasos escritos en Python.
          </>}
          {hi === "app" && <>
            <b>Analogía:</b> el bizcochuelo ya horneado, decorado y servido en la mesa es la "app".
            Lleva detrás la receta (el programa), escrita en un idioma (el lenguaje), pero ahora es algo
            que cualquiera puede disfrutar sin saber nada de cocina.
          </>}
        </div>
      </div>

      <div className="callout" style={{marginTop: 14, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
        <span className="ico">🎯</span>
        <div>
          <b>Resumen rápido:</b> aprendes un <b>lenguaje</b> → escribes <b>programas</b> → empaquetas algunos como <b>apps</b> y los distribuyes al mundo.
          En este curso vamos a entender por qué ese "empaquetar y distribuir" es lo más difícil — y dónde aparecen las bases de datos.
        </div>
      </div>

      <div className="row" style={{marginTop: 14, gap: 14}}>
        <div className="callout" style={{flex:"1 1 240px"}}>
          <span className="ico" style={{background:"var(--lav)"}}>💡</span>
          <div><b>"Software"</b> es el término general para programas y apps. Por eso a quien los escribe se le llama "ingeniero de software".</div>
        </div>
        <div className="callout" style={{flex:"1 1 240px"}}>
          <span className="ico" style={{background:"var(--sun)"}}>🤔</span>
          <div><b>"Aplicación"</b> y <b>"app"</b> son sinónimos. Solo que "app" en inglés se popularizó con los celulares.</div>
        </div>
      </div>
    </>
  );
}
window.FundStep1 = FundStep1;
