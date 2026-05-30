// Step 3 — Tipos de datos
function Step3(){
  const types = [
    { k:"INT", lab:"Número entero", ex:"7, 42, 1000", cls:"sky", icon:"🔢" },
    { k:"TEXT", lab:"Texto", ex:"'Lucía', 'Hola 👋'", cls:"mint", icon:"🔤" },
    { k:"DECIMAL", lab:"Número con decimales", ex:"3.14, 9.99", cls:"sun", icon:"💰" },
    { k:"BOOLEAN", lab:"Verdadero / Falso", ex:"true / false", cls:"coral", icon:"✅" },
    { k:"DATE", lab:"Fecha", ex:"2026-05-26", cls:"lav", icon:"📅" },
    { k:"TIME", lab:"Hora", ex:"14:30:00", cls:"rose", icon:"⏰" },
    { k:"BLOB", lab:"Archivo/imagen", ex:"foto.png", cls:"sky", icon:"🖼️" },
    { k:"JSON", lab:"Datos anidados", ex:"{ color: 'rojo' }", cls:"mint", icon:"📦" },
  ];

  const samples = [
    { val:"Mateo", a:"TEXT" },
    { val:"42", a:"INT" },
    { val:"true", a:"BOOLEAN" },
    { val:"2026-05-26", a:"DATE" },
    { val:"9.99", a:"DECIMAL" },
  ];
  const [idx, setIdx] = React.useState(0);
  const [picked, setPicked] = React.useState(null);
  const current = samples[idx];

  return (
    <>
      <h1 className="step-title">Cada columna guarda un <span style={{color:"var(--mint-deep)"}}>tipo</span> de dato.</h1>
      <p className="step-lede">
        Así como en tu mochila no mezclas el almuerzo con los lápices, en una base de datos
        cada columna guarda <b>un tipo</b> específico: números, texto, fechas, sí/no…
      </p>

      <div className="dt-grid" style={{marginBottom:24}}>
        {types.map(t => (
          <div key={t.k} className={`dt-card ${t.cls}`}>
            <div style={{fontSize:24}}>{t.icon}</div>
            <div className="lab">{t.k}</div>
            <div style={{fontSize:13, color:"var(--ink-soft)", marginTop:2}}>{t.lab}</div>
            <div className="ex">ej: {t.ex}</div>
          </div>
        ))}
      </div>

      <div className="callout" style={{background:"#fff", borderStyle:"solid", borderColor:"var(--line)"}}>
        <span className="ico" style={{background:"var(--lav)"}}>🎯</span>
        <div style={{flex:1}}>
          <div style={{fontWeight:600, marginBottom:6}}>Mini-juego: ¿qué tipo de dato es?</div>
          <div className="row" style={{alignItems:"center", gap:14}}>
            <div className="mono" style={{
              padding:"10px 18px", background:"#22223b", color:"#fff",
              borderRadius:10, fontSize:18, border:"3px solid var(--line)"
            }}>{current.val}</div>
            <div className="row" style={{gap:8}}>
              {["TEXT","INT","BOOLEAN","DATE","DECIMAL"].map(opt => (
                <button
                  key={opt}
                  className="btn"
                  style={{
                    padding:"8px 12px", fontSize:13,
                    background: picked === opt ? (opt === current.a ? "var(--mint)" : "var(--coral)") : "white"
                  }}
                  onClick={() => setPicked(opt)}
                >{opt}</button>
              ))}
            </div>
            <button
              className="btn primary"
              style={{padding:"8px 14px", fontSize:13, marginLeft:"auto"}}
              onClick={() => { setIdx((idx+1) % samples.length); setPicked(null); }}
            >Otro →</button>
          </div>
          {picked && (
            <div style={{marginTop:10, fontSize:14}}>
              {picked === current.a
                ? <>🎉 <b>¡Correcto!</b> <span className="mono">{current.val}</span> es <b>{current.a}</b>.</>
                : <>❌ Casi: <span className="mono">{current.val}</span> es de tipo <b>{current.a}</b>.</>}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
window.Step3 = Step3;
