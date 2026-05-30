// Step 1 — ¿Qué es una base de datos?
function Step1(){
  const [picked, setPicked] = React.useState(null);
  const items = [
    { id:"a", emoji:"📚", label:"Una biblioteca con libros ordenados", level:"near",
      why:"Casi… 🤏 La biblioteca es perfecta para encontrar cosas, pero escribir un libro nuevo o cambiar uno es lento. Una base de datos sí puede agregar y modificar información a toda velocidad. ¡Buena intuición!" },
    { id:"b", emoji:"🎨", label:"Un cuadro pintado a mano", level:"no",
      why:"No del todo: una base de datos no es una imagen, ¡es información que se consulta y cambia!" },
    { id:"c", emoji:"🗃️", label:"Una caja gigante con fichas organizadas", level:"yes",
      why:"¡Exacto! Filas y filas de fichas listas para consultar, agregar, cambiar o quitar al instante." },
    { id:"d", emoji:"🍕", label:"Una pizza con muchos ingredientes", level:"no",
      why:"Rica, pero no. Una base de datos guarda datos, no queso." },
  ];

  const tone = {
    yes:  { bg:"var(--mint)",  soft:"#e0f7ec", border:"var(--mint-deep)",  icon:"✓" },
    near: { bg:"var(--sun)",   soft:"#fff5d6", border:"var(--sun-deep)",   icon:"≈" },
    no:   { bg:"var(--coral)", soft:"#ffe1db", border:"var(--coral-deep)", icon:"✗" },
  };

  return (
    <>
      <h1 className="step-title">Imagina una biblioteca <span style={{color:"var(--coral-deep)"}}>gigante</span> de información.</h1>
      <p className="step-lede">
        Una <b>base de datos</b> es un lugar donde guardamos información de forma muy ordenada,
        para encontrarla rápido cuando la necesitemos. Como una biblioteca con miles de libros, pero todo dentro de la computadora.
      </p>

      <div className="row" style={{alignItems:"stretch"}}>
        <div className="box-stack" aria-hidden="true">
          <div className="box float" style={{ top:10, left:20, background:"var(--sky)" }}>📕 Usuarios</div>
          <div className="box float delay-1" style={{ top:90, left:60, background:"var(--mint)" }}>📗 Productos</div>
          <div className="box float delay-2" style={{ top:170, left:30, background:"var(--coral)" }}>📘 Pedidos</div>
        </div>

        <div className="col" style={{flex:"1 1 320px", minWidth:280}}>
          <div className="callout">
            <span className="ico">💡</span>
            <div>
              <b>En pocas palabras:</b> una base de datos guarda datos organizados en <b>tablas</b>,
              y nosotros podemos pedirle cosas con un idioma especial llamado <b>SQL</b>.
              ¡Lo vamos a aprender juntos!
            </div>
          </div>

          <div>
            <div style={{fontWeight:600, marginBottom:10}}>Juego rápido: ¿qué se le parece más?</div>
            <div className="row" style={{gap:10}}>
              {items.map(it => (
                <button
                  key={it.id}
                  onClick={() => setPicked(it)}
                  className="btn"
                  style={{
                    flex:"1 1 220px",
                    background: picked?.id === it.id ? tone[it.level].bg : "white",
                    textAlign:"left", padding:"10px 14px", fontSize:14
                  }}
                >
                  <span style={{fontSize:20, marginRight:8}}>{it.emoji}</span>
                  {it.label}
                </button>
              ))}
            </div>
            {picked && (
              <div className="callout reveal" style={{marginTop:12, background: tone[picked.level].soft, borderColor: tone[picked.level].border}}>
                <span className="ico" style={{background: tone[picked.level].bg}}>
                  {tone[picked.level].icon}
                </span>
                <div>{picked.why}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
window.Step1 = Step1;
