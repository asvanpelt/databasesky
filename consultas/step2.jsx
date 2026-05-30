// Consultas · Step 2 — Lista de alumnos de un curso (JOIN simple)
function ConsStep2(){
  const [curso, setCurso] = React.useState("3ro A");
  const data = {
    "3ro A": [
      { id:1, nombre:"Lucía Pérez",   email:"lucia@gmail.com",  tipo:"alumno" },
      { id:2, nombre:"Mateo Gómez",   email:"mateo@gmail.com",  tipo:"alumno" },
      { id:3, nombre:"Sofía Ramírez", email:"sofia@gmail.com",  tipo:"alumno" },
    ],
    "3ro B": [
      { id:4, nombre:"Diego Soto",    email:"diegoa@gmail.com", tipo:"alumno" },
      { id:5, nombre:"Valeria Torres",email:"valeria@gmail.com",tipo:"alumno" },
    ],
    "4to A": [],
  };

  const sql = `SELECT s.id, s.nombre, s.email
FROM suscriptores s
JOIN suscriptores_grupos sg ON sg.suscriptor_id = s.id
JOIN grupos g                ON g.id = sg.grupo_id
WHERE g.nombre = '${curso}'
  AND s.tipo = 'alumno'
ORDER BY s.nombre;`;

  return (
    <>
      <h1 className="step-title">Pregunta #1: <span style={{color:"var(--sky-deep)"}}>¿quiénes están en 3ro A?</span></h1>
      <p className="step-lede">
        La info vive en <b>3 tablas</b>: <span className="mono">suscriptores</span>, <span className="mono">grupos</span>,
        y la tabla puente <span className="mono">suscriptores_grupos</span>.
        Las unimos con <b>JOIN</b>, filtramos por nombre del curso y por tipo "alumno".
      </p>

      <div style={{marginBottom: 14}}>
        <span style={{fontWeight:600, marginRight:10, fontSize:14}}>Probar con:</span>
        {Object.keys(data).map(c => (
          <button key={c} className="btn"
            onClick={() => setCurso(c)}
            style={{
              background: curso === c ? "var(--sky)" : "white",
              padding:"6px 12px", fontSize:13, marginRight: 6, fontFamily:"var(--mono)"
            }}
          >{c}</button>
        ))}
      </div>

      <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
        <div style={{flex:"1 1 400px", minWidth: 320}}>
          <div className="code-lined" key={sql}>
            <div className="header">
              <div className="dots"><span></span><span></span><span></span></div>
              <span className="mono">query.sql</span>
            </div>
            <pre><SqlHighlight code={sql} /></pre>
          </div>
        </div>

        <div style={{flex:"1 1 320px", minWidth: 280}}>
          <ResultTable cols={["id","nombre","email"]} rows={data[curso]} caption={`alumnos de ${curso}`} />
        </div>
      </div>

      <div className="row" style={{marginTop: 22, gap: 18}}>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--lav)"}}>🪜</span>
          <div>
            <b>Lee el JOIN como una escalera:</b> empieza en <span className="mono">suscriptores</span>,
            "salta" a <span className="mono">suscriptores_grupos</span> usando el id del suscriptor,
            y de ahí "salta" a <span className="mono">grupos</span> usando el id del grupo.
          </div>
        </div>
        <div className="callout" style={{flex:"1 1 280px", background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
          <span className="ico">🏷️</span>
          <div>
            <b>Alias cortos</b> (<span className="mono">s</span>, <span className="mono">g</span>, <span className="mono">sg</span>):
            hacen la consulta legible. Sin alias, tendrías que repetir todo el nombre de tabla.
          </div>
        </div>
      </div>
    </>
  );
}
window.ConsStep2 = ConsStep2;
