// Step 2 — Tablas: filas y columnas
function Step2(){
  const [hovered, setHovered] = React.useState(null); // 'row' | 'col' | null
  const rows = [
    { id: 1, nombre: "Lucía", edad: 9, mascota: "🐱 Gato" },
    { id: 2, nombre: "Mateo", edad: 11, mascota: "🐶 Perro" },
    { id: 3, nombre: "Sofía", edad: 8, mascota: "🐰 Conejo" },
    { id: 4, nombre: "Diego", edad: 10, mascota: "🐠 Pez" },
  ];
  return (
    <>
      <h1 className="step-title">Las tablas son como <span style={{color:"var(--sky-deep)"}}>hojas de cuaderno</span>.</h1>
      <p className="step-lede">
        Cada tabla tiene <b>columnas</b> (los títulos, arriba) y <b>filas</b> (cada fila guarda <b>un</b> elemento).
        Pasa el mouse por la tabla para verlas resaltadas.
      </p>

      <div className="row" style={{alignItems:"flex-start"}}>
        <div style={{flex:"1 1 360px", minWidth:300}}>
          <div className="mini-table" style={{minWidth:0, width:"100%"}}>
            <div className="cap sky">📒 Tabla: <span className="mono" style={{marginLeft:6}}>amiguitos</span></div>
            <table>
              <thead>
                <tr>
                  {["id","nombre","edad","mascota"].map(c => (
                    <th
                      key={c}
                      onMouseEnter={() => setHovered({type:"col", val:c})}
                      onMouseLeave={() => setHovered(null)}
                      style={{ background: hovered?.type==="col" && hovered.val===c ? "var(--sun)" : undefined, cursor:"pointer" }}
                    >{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(r => (
                  <tr
                    key={r.id}
                    onMouseEnter={() => setHovered({type:"row", val:r.id})}
                    onMouseLeave={() => setHovered(null)}
                    className={hovered?.type==="row" && hovered.val===r.id ? "hl" : ""}
                    style={{cursor:"pointer"}}
                  >
                    <td className="pk">{r.id}</td>
                    <td>{r.nombre}</td>
                    <td>{r.edad}</td>
                    <td>{r.mascota}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="col" style={{flex:"1 1 280px", minWidth:260}}>
          <div className="callout" style={{background:"#dff0ff", borderColor:"var(--sky-deep)"}}>
            <span className="ico" style={{background:"var(--sky)"}}>↕</span>
            <div>
              <b>Las columnas</b> dicen <i>qué tipo de información</i> guardamos.
              Aquí: <span className="chip"><span className="sw" style={{background:"var(--sky)"}}/>nombre</span>{" "}
              <span className="chip"><span className="sw" style={{background:"var(--mint)"}}/>edad</span>{" "}
              <span className="chip"><span className="sw" style={{background:"var(--coral)"}}/>mascota</span>.
            </div>
          </div>
          <div className="callout" style={{background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
            <span className="ico">↔</span>
            <div>
              <b>Las filas</b> son los datos en sí. Cada fila es <i>una persona</i>, <i>un producto</i>, <i>una cosa</i>.
            </div>
          </div>
          <div className="callout" style={{background:"#ede2ff", borderColor:"var(--lav-deep)"}}>
            <span className="ico" style={{background:"var(--lav)"}}>★</span>
            <div>
              A esto, en jerga de bases de datos, también se le llama <b>registro</b> (fila) y <b>campo</b> (columna).
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
window.Step2 = Step2;
