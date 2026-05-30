// Step 6 — Normalización (separar info para no repetir)
function Step6(){
  const [split, setSplit] = React.useState(false);

  const messy = [
    { id:1, alumno:"Lucía", curso:"Matemática", profe:"Sra. Ana", salon:"A-101" },
    { id:2, alumno:"Mateo", curso:"Matemática", profe:"Sra. Ana", salon:"A-101" },
    { id:3, alumno:"Lucía", curso:"Arte",        profe:"Sr. Beto", salon:"B-202" },
    { id:4, alumno:"Sofía", curso:"Arte",        profe:"Sr. Beto", salon:"B-202" },
  ];

  const alumnos = [
    { id:1, nombre:"Lucía" },
    { id:2, nombre:"Mateo" },
    { id:3, nombre:"Sofía" },
  ];
  const cursos = [
    { id:10, nombre:"Matemática", profe:"Sra. Ana", salon:"A-101" },
    { id:11, nombre:"Arte",        profe:"Sr. Beto", salon:"B-202" },
  ];
  const inscripciones = [
    { alumnoId:1, cursoId:10 },
    { alumnoId:2, cursoId:10 },
    { alumnoId:1, cursoId:11 },
    { alumnoId:3, cursoId:11 },
  ];

  return (
    <>
      <h1 className="step-title">Ordena tu cuarto: no repitas <span style={{color:"var(--coral-deep)"}}>la misma cosa</span> mil veces.</h1>
      <p className="step-lede">
        Si guardamos todo en una sola tabla, repetimos información (el nombre del profe, el salón…).
        Si el profe cambia, ¡tendríamos que cambiarlo en cada fila! La solución se llama <b>normalización</b>:
        partir la información en varias tablas pequeñas que se conectan.
      </p>

      <div style={{textAlign:"center", marginBottom:18}}>
        <button className="btn primary" onClick={() => setSplit(s => !s)}>
          {split ? "← Volver a la tabla desordenada" : "Separar en varias tablas →"}
        </button>
      </div>

      {!split ? (
        <div className="reveal">
          <div className="mini-table" style={{width:"100%"}}>
            <div className="cap coral">😵 Todo mezclado: <span className="mono" style={{marginLeft:6}}>clases_messy</span></div>
            <table>
              <thead>
                <tr><th>id</th><th>alumno</th><th>curso</th><th>profe</th><th>salon</th></tr>
              </thead>
              <tbody>
                {messy.map(r => (
                  <tr key={r.id}>
                    <td className="pk">{r.id}</td>
                    <td>{r.alumno}</td>
                    <td>{r.curso}</td>
                    <td><span style={{background:"#ffe1db", padding:"2px 6px", borderRadius:6}}>{r.profe}</span></td>
                    <td><span style={{background:"#ffe1db", padding:"2px 6px", borderRadius:6}}>{r.salon}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="callout" style={{marginTop:14, background:"#ffe1db", borderColor:"var(--coral-deep)"}}>
            <span className="ico" style={{background:"var(--coral)"}}>!</span>
            <div>
              <b>Problema:</b> "Sra. Ana" y "A-101" se repiten dos veces. Si ella cambia de salón, hay que tocar varias filas. 😱
            </div>
          </div>
        </div>
      ) : (
        <div className="reveal">
          <div className="row" style={{gap:18}}>
            <div className="mini-table" style={{flex:"1 1 220px"}}>
              <div className="cap mint">🎒 alumnos</div>
              <table>
                <thead><tr><th>id 🔑</th><th>nombre</th></tr></thead>
                <tbody>{alumnos.map(a => (
                  <tr key={a.id}><td className="pk">{a.id}</td><td>{a.nombre}</td></tr>
                ))}</tbody>
              </table>
            </div>
            <div className="mini-table" style={{flex:"1 1 280px"}}>
              <div className="cap sky">📚 cursos</div>
              <table>
                <thead><tr><th>id 🔑</th><th>nombre</th><th>profe</th><th>salon</th></tr></thead>
                <tbody>{cursos.map(c => (
                  <tr key={c.id}><td className="pk">{c.id}</td><td>{c.nombre}</td><td>{c.profe}</td><td>{c.salon}</td></tr>
                ))}</tbody>
              </table>
            </div>
            <div className="mini-table" style={{flex:"1 1 220px"}}>
              <div className="cap lav">🔗 inscripciones</div>
              <table>
                <thead><tr><th>alumnoId →</th><th>cursoId →</th></tr></thead>
                <tbody>{inscripciones.map((x,i) => (
                  <tr key={i}><td className="fk">{x.alumnoId}</td><td className="fk">{x.cursoId}</td></tr>
                ))}</tbody>
              </table>
            </div>
          </div>
          <div className="callout" style={{marginTop:14, background:"#e0f7ec", borderColor:"var(--mint-deep)"}}>
            <span className="ico" style={{background:"var(--mint)"}}>✓</span>
            <div>
              <b>Mucho mejor:</b> el dato del profe vive una sola vez en <span className="mono">cursos</span>.
              La tabla <span className="mono">inscripciones</span> conecta a los alumnos con sus cursos. ¡Limpio y ordenado!
            </div>
          </div>
        </div>
      )}
    </>
  );
}
window.Step6 = Step6;
