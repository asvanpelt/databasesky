// Step 4 — La llave primaria
function Step4(){
  const [showId, setShowId] = React.useState(true);
  const rows = [
    { id: 1, nombre: "Lucía", apellido: "Pérez" },
    { id: 2, nombre: "Mateo", apellido: "Gómez" },
    { id: 3, nombre: "Lucía", apellido: "Ramírez" }, // same name!
    { id: 4, nombre: "Mateo", apellido: "Soto" },
  ];

  return (
    <>
      <h1 className="step-title">La <span style={{color:"var(--sun-deep)"}}>llave primaria</span> 🔑 da una identidad única.</h1>
      <p className="step-lede">
        Si hay dos personas llamadas "Lucía", ¿cómo sabemos cuál es cuál? Por eso cada fila tiene
        una <b>llave primaria</b> (Primary Key): un número único que nadie más comparte. Como tu número de carnet.
      </p>

      <div className="row" style={{alignItems:"flex-start"}}>
        <div style={{flex:"1 1 360px", minWidth:300}}>
          <div className="mini-table" style={{width:"100%", minWidth:0}}>
            <div className="cap sun">📒 Tabla: <span className="mono" style={{marginLeft:6}}>personas</span></div>
            <table>
              <thead>
                <tr>
                  {showId && <th>id 🔑</th>}
                  <th>nombre</th>
                  <th>apellido</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(r => (
                  <tr key={r.id}>
                    {showId && <td className="pk">{r.id}</td>}
                    <td>{r.nombre}</td>
                    <td>{r.apellido}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{marginTop:14}}>
            <button className="btn primary" onClick={() => setShowId(s => !s)}>
              {showId ? "Quitar la llave primaria 😱" : "Volver a poner la llave 🔑"}
            </button>
          </div>
        </div>

        <div className="col" style={{flex:"1 1 320px", minWidth:280}}>
          <div className="callout">
            <span className="ico">🔑</span>
            <div>
              <b>Reglas de la llave primaria:</b>
              <ul style={{margin:"8px 0 0 16px", padding:0, lineHeight:1.55}}>
                <li><b>Única</b>: no se repite jamás.</li>
                <li><b>Obligatoria</b>: nunca puede estar vacía.</li>
                <li><b>Estable</b>: no debería cambiar con el tiempo.</li>
              </ul>
            </div>
          </div>

          <div className="callout" style={{
            background: showId ? "#e0f7ec" : "#ffe1db",
            borderColor: showId ? "var(--mint-deep)" : "var(--coral-deep)"
          }}>
            <span className="ico" style={{background: showId ? "var(--mint)" : "var(--coral)"}}>
              {showId ? "✓" : "!"}
            </span>
            <div>
              {showId
                ? <>Con la llave, sabemos que <span className="mono">id=1</span> es <b>Lucía Pérez</b> y <span className="mono">id=3</span> es <b>Lucía Ramírez</b>. ¡Ya no se confunden!</>
                : <>Sin llave, hay <b>dos Lucías</b> y <b>dos Mateos</b>. La computadora no sabría a cuál te refieres. 😵</>}
            </div>
          </div>

          <div className="key-vis">🔑 PRIMARY KEY = id</div>
        </div>
      </div>
    </>
  );
}
window.Step4 = Step4;
