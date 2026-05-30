// Step 7 — CRUD
function Step7(){
  const [active, setActive] = React.useState("R");
  const actions = {
    C: { lab:"Create", emoji:"➕", color:"var(--mint)", sql:"INSERT INTO …", desc:"Crear una fila nueva (agregar un dato)." },
    R: { lab:"Read",   emoji:"🔎", color:"var(--sky)",  sql:"SELECT … FROM …", desc:"Leer / consultar lo que hay guardado." },
    U: { lab:"Update", emoji:"✏️", color:"var(--sun)",  sql:"UPDATE … SET …",   desc:"Actualizar / modificar datos existentes." },
    D: { lab:"Delete", emoji:"🗑️", color:"var(--coral)",sql:"DELETE FROM …",    desc:"Borrar / eliminar una fila." },
  };
  const a = actions[active];

  return (
    <>
      <h1 className="step-title">Las 4 acciones mágicas: <span style={{color:"var(--lav-deep)"}}>CRUD</span>.</h1>
      <p className="step-lede">
        Con una base de datos solo se hacen <b>4 cosas</b>. Crear, leer, actualizar y borrar.
        Sus iniciales en inglés forman la palabra <b>CRUD</b>. Toca cada una:
      </p>

      <div className="crud-grid">
        {Object.entries(actions).map(([k, v]) => (
          <div
            key={k}
            className={`crud-card ${active === k ? "active" : ""}`}
            onClick={() => setActive(k)}
            style={{ background: active === k ? v.color : "white" }}
          >
            <div className="big">{v.emoji} {k}</div>
            <div className="lab">{v.lab}</div>
            <div className="sql">{v.sql}</div>
          </div>
        ))}
      </div>

      <div className="callout reveal" style={{marginTop:22, background:"#fff5d6", borderColor:"var(--sun-deep)"}} key={active}>
        <span className="ico">{a.emoji}</span>
        <div style={{flex:1}}>
          <div style={{fontWeight:700, fontSize:18}}>{a.lab} — {a.desc}</div>
          <div className="mono" style={{marginTop:8, fontSize:15}}>
            {active === "C" && "INSERT INTO amiguitos (nombre, edad) VALUES ('Pablo', 9);"}
            {active === "R" && "SELECT nombre, edad FROM amiguitos;"}
            {active === "U" && "UPDATE amiguitos SET edad = 10 WHERE nombre = 'Pablo';"}
            {active === "D" && "DELETE FROM amiguitos WHERE nombre = 'Pablo';"}
          </div>
        </div>
      </div>

      <div className="row" style={{marginTop:18}}>
        <div className="callout" style={{flex:1, background:"white"}}>
          <span className="ico" style={{background:"var(--lav)"}}>💬</span>
          <div>
            <b>SQL</b> significa <i>Structured Query Language</i>, o sea: "Idioma para hacerle preguntas
            (y pedidos) a una base de datos". Es como hablar con la biblioteca y decir
            "tráeme todos los libros de animales por favor".
          </div>
        </div>
      </div>
    </>
  );
}
window.Step7 = Step7;
