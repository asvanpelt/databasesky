// Step 5 — Relaciones entre tablas
function Step5(){
  // visual stage with two tables and an SVG line
  const [hi, setHi] = React.useState(null); // person id

  const personas = [
    { id: 1, nombre: "Lucía" },
    { id: 2, nombre: "Mateo" },
    { id: 3, nombre: "Sofía" },
  ];
  const mascotas = [
    { id: 10, nombre: "Bigotes", tipo:"🐱", duenoId: 1 },
    { id: 11, nombre: "Rex",     tipo:"🐶", duenoId: 2 },
    { id: 12, nombre: "Luna",    tipo:"🐰", duenoId: 3 },
    { id: 13, nombre: "Pepito",  tipo:"🐠", duenoId: 1 },
  ];

  return (
    <>
      <h1 className="step-title">Las tablas se <span style={{color:"var(--lav-deep)"}}>conectan</span> entre sí.</h1>
      <p className="step-lede">
        Imagina una tabla de <b>personas</b> y otra de <b>mascotas</b>.
        En lugar de repetir el nombre del dueño una y otra vez, guardamos solo su <b>id</b>.
        A eso le llamamos <b>llave foránea</b> (Foreign Key): apunta a otra tabla.
      </p>

      <div className="row" style={{alignItems:"flex-start", gap:30}}>
        <div className="mini-table" style={{flex:"1 1 220px"}}>
          <div className="cap lav">👧 personas</div>
          <table>
            <thead>
              <tr><th>id 🔑</th><th>nombre</th></tr>
            </thead>
            <tbody>
              {personas.map(p => (
                <tr key={p.id} className={hi === p.id ? "hl" : ""}
                    onMouseEnter={() => setHi(p.id)}
                    onMouseLeave={() => setHi(null)}
                    style={{cursor:"pointer"}}
                >
                  <td className="pk">{p.id}</td>
                  <td>{p.nombre}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{
          flex:"0 0 auto", alignSelf:"center", textAlign:"center",
          fontWeight:700, color:"var(--coral-deep)"
        }}>
          <div style={{fontSize:34, lineHeight:1}}>↔</div>
          <div style={{fontSize:12, fontFamily:"var(--mono)"}}>FK</div>
        </div>

        <div className="mini-table" style={{flex:"1 1 320px"}}>
          <div className="cap coral">🐾 mascotas</div>
          <table>
            <thead>
              <tr><th>id 🔑</th><th>nombre</th><th>duenoId →</th></tr>
            </thead>
            <tbody>
              {mascotas.map(m => (
                <tr key={m.id} className={hi === m.duenoId ? "hl" : ""}
                    onMouseEnter={() => setHi(m.duenoId)}
                    onMouseLeave={() => setHi(null)}
                    style={{cursor:"pointer"}}
                >
                  <td className="pk">{m.id}</td>
                  <td>{m.tipo} {m.nombre}</td>
                  <td className="fk">{m.duenoId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="callout" style={{marginTop:22}}>
        <span className="ico" style={{background:"var(--coral)"}}>🔗</span>
        <div>
          Pasa el mouse por una fila para ver la conexión:
          <span className="badge lav" style={{marginLeft:8}}>id</span> en personas se conecta con
          <span className="badge coral" style={{marginLeft:6}}>duenoId</span> en mascotas.
          Una persona puede tener <b>muchas mascotas</b> → relación <b>uno a muchos</b>.
        </div>
      </div>

      <div className="row" style={{marginTop:14}}>
        <div className="callout" style={{flex:"1 1 240px", background:"#e0f7ec", borderColor:"var(--mint-deep)"}}>
          <span className="ico" style={{background:"var(--mint)"}}>1:1</span>
          <div><b>Uno a uno</b> — un país tiene una capital, una capital pertenece a un país.</div>
        </div>
        <div className="callout" style={{flex:"1 1 240px", background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
          <span className="ico">1:N</span>
          <div><b>Uno a muchos</b> — una persona puede tener muchas mascotas.</div>
        </div>
        <div className="callout" style={{flex:"1 1 240px", background:"#ede2ff", borderColor:"var(--lav-deep)"}}>
          <span className="ico" style={{background:"var(--lav)"}}>N:N</span>
          <div><b>Muchos a muchos</b> — varios estudiantes y varias clases.</div>
        </div>
      </div>
    </>
  );
}
window.Step5 = Step5;
