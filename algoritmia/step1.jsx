// Algo · Step 1 — ¿Qué es un algoritmo?
function AlgoStep1(){
  const [recipe, setRecipe] = React.useState("sandwich");
  const recipes = {
    sandwich: {
      lab: "🥪 Sandwich",
      steps: [
        "Sacar 2 rebanadas de pan",
        "Untar mantequilla en una rebanada",
        "Poner jamón sobre la mantequilla",
        "Poner queso sobre el jamón",
        "Cubrir con la otra rebanada",
        "Cortar por la mitad",
        "¡Comer!",
      ],
    },
    despertar: {
      lab: "⏰ Despertar y salir de casa",
      steps: [
        "Apagar la alarma",
        "Levantarse de la cama",
        "Cepillarse los dientes",
        "Vestirse",
        "Desayunar",
        "Tomar la mochila",
        "Salir por la puerta",
      ],
    },
    buscar_alumno: {
      lab: "🔎 Buscar a un alumno en una lista",
      steps: [
        "Tomar el primer nombre de la lista",
        "¿Es el alumno que busco? Si sí → terminar",
        "Si no, pasar al siguiente nombre",
        "Repetir hasta encontrarlo o llegar al final",
      ],
    },
  };

  return (
    <>
      <h1 className="step-title">Un <span style={{color:"var(--sun-deep)"}}>algoritmo</span> es una receta.</h1>
      <p className="step-lede">
        Es una <b>secuencia de pasos finitos y claros</b> para resolver un problema o hacer una tarea.
        Los algoritmos existen mucho antes que las computadoras: tu rutina al despertar, una receta de cocina,
        cómo amarrar los zapatos. <b>Pensar en algoritmos = pensar como programador.</b>
      </p>

      <div className="row" style={{gap: 8, marginBottom: 18}}>
        {Object.entries(recipes).map(([k, v]) => (
          <button key={k} className="btn"
            onClick={() => setRecipe(k)}
            style={{
              background: recipe === k ? "var(--sun)" : "white",
              padding:"8px 14px", fontSize:14
            }}
          >{v.lab}</button>
        ))}
      </div>

      <div className="reveal" key={recipe}>
        <div style={{
          background: "white", border:"3px solid var(--line)",
          borderRadius: "var(--r-md)", boxShadow: "var(--shadow)",
          padding: 20,
        }}>
          <div style={{
            fontFamily: "var(--mono)", fontSize: 12, color: "var(--ink-soft)",
            marginBottom: 12, textTransform: "uppercase", letterSpacing: ".06em"
          }}>Algoritmo · {recipes[recipe].lab}</div>
          {recipes[recipe].steps.map((s, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "flex-start", gap: 12,
              padding: "8px 0",
              borderBottom: i < recipes[recipe].steps.length - 1 ? "1px dashed rgba(34,34,59,.15)" : "none"
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: 8,
                background: "var(--sun)", border:"2px solid var(--line)",
                display:"grid", placeItems:"center",
                fontWeight: 700, fontSize: 13,
                flex: "0 0 auto"
              }}>{i + 1}</div>
              <div style={{fontSize: 15, lineHeight: 1.5, paddingTop: 3}}>{s}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="row" style={{marginTop: 22, gap: 14}}>
        <div className="callout" style={{flex:"1 1 240px"}}>
          <span className="ico" style={{background:"var(--mint)"}}>📏</span>
          <div><b>Finito:</b> tiene un número de pasos definidos. Termina.</div>
        </div>
        <div className="callout" style={{flex:"1 1 240px"}}>
          <span className="ico" style={{background:"var(--sky)"}}>🎯</span>
          <div><b>Preciso:</b> cada paso es claro, sin ambigüedades.</div>
        </div>
        <div className="callout" style={{flex:"1 1 240px"}}>
          <span className="ico" style={{background:"var(--lav)"}}>📥📤</span>
          <div><b>Tiene entrada y salida:</b> recibe datos y produce un resultado.</div>
        </div>
        <div className="callout" style={{flex:"1 1 240px"}}>
          <span className="ico" style={{background:"var(--coral)"}}>🔁</span>
          <div><b>Reutilizable:</b> sirve para muchos casos, no solo uno.</div>
        </div>
      </div>

      <div className="callout" style={{marginTop: 14, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
        <span className="ico">🤖</span>
        <div>
          <b>Cuando programas, traduces algoritmos a un lenguaje</b> que la computadora entiende
          (Python, JavaScript, etc.). Pero <i>primero</i> piensas el algoritmo, en cualquier idioma humano.
          Esa es la parte importante.
        </div>
      </div>
    </>
  );
}
window.AlgoStep1 = AlgoStep1;
