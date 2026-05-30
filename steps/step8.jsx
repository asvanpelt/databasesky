// Step 8 — SELECT: hacer preguntas
function Step8(){
  const data = [
    { id:1, nombre:"Lucía",  edad: 9, ciudad:"Lima",     mascota:"🐱" },
    { id:2, nombre:"Mateo",  edad:11, ciudad:"Bogotá",   mascota:"🐶" },
    { id:3, nombre:"Sofía",  edad: 8, ciudad:"Lima",     mascota:"🐰" },
    { id:4, nombre:"Diego",  edad:10, ciudad:"Quito",    mascota:"🐠" },
    { id:5, nombre:"Valeria",edad:12, ciudad:"Bogotá",   mascota:"🦜" },
  ];

  const [cols, setCols] = React.useState(["nombre","edad"]);
  const [city, setCity] = React.useState("(todas)");
  const [minAge, setMinAge] = React.useState(0);
  const [order, setOrder] = React.useState("ninguno");

  const allCols = ["id","nombre","edad","ciudad","mascota"];
  const cities = ["(todas)", ...Array.from(new Set(data.map(d => d.ciudad)))];

  let result = data.filter(r => (city === "(todas)" || r.ciudad === city) && r.edad >= minAge);
  if (order === "edad") result = [...result].sort((a,b) => a.edad - b.edad);
  if (order === "nombre") result = [...result].sort((a,b) => a.nombre.localeCompare(b.nombre));

  const sql = [
    `SELECT ${cols.length === allCols.length ? "*" : cols.join(", ")}`,
    `FROM amiguitos`,
    (city !== "(todas)" || minAge > 0) &&
      `WHERE ${[
        city !== "(todas)" && `ciudad = '${city}'`,
        minAge > 0 && `edad >= ${minAge}`,
      ].filter(Boolean).join(" AND ")}`,
    order !== "ninguno" && `ORDER BY ${order}`,
  ].filter(Boolean).join("\n") + ";";

  const toggleCol = (c) => {
    setCols(cs => cs.includes(c) ? cs.filter(x => x !== c) : [...cs, c]);
  };

  return (
    <>
      <h1 className="step-title">SELECT: hacerle <span style={{color:"var(--sky-deep)"}}>preguntas</span> a la base.</h1>
      <p className="step-lede">
        <b>SELECT</b> es la palabra mágica para <i>leer</i>. Le decimos:
        "<b>SELECCIONA</b> estas columnas <b>DE</b> esta tabla <b>DONDE</b> se cumpla algo".
        Arma tu propia consulta:
      </p>

      <div className="row" style={{gap:18}}>
        <div className="col" style={{flex:"1 1 380px", minWidth:300}}>
          <div className="callout" style={{background:"white"}}>
            <span className="ico" style={{background:"var(--sky)"}}>1</span>
            <div style={{flex:1}}>
              <b>¿Qué columnas quieres ver?</b>
              <div className="row" style={{gap:8, marginTop:8}}>
                {allCols.map(c => (
                  <button key={c} className="btn"
                    style={{
                      padding:"6px 12px", fontSize:13,
                      background: cols.includes(c) ? "var(--sky)" : "white"
                    }}
                    onClick={() => toggleCol(c)}
                  >{c}</button>
                ))}
              </div>
            </div>
          </div>

          <div className="callout" style={{background:"white"}}>
            <span className="ico" style={{background:"var(--mint)"}}>2</span>
            <div style={{flex:1}}>
              <b>Filtra por ciudad</b> y edad mínima:
              <div className="row" style={{gap:8, marginTop:8, alignItems:"center"}}>
                <select value={city} onChange={e => setCity(e.target.value)}
                  className="btn" style={{padding:"8px 12px", fontSize:13}}>
                  {cities.map(c => <option key={c}>{c}</option>)}
                </select>
                <label style={{fontSize:13, color:"var(--ink-soft)"}}>edad ≥ {minAge}</label>
                <input type="range" min="0" max="13" value={minAge}
                  onChange={e => setMinAge(+e.target.value)} style={{flex:1}} />
              </div>
            </div>
          </div>

          <div className="callout" style={{background:"white"}}>
            <span className="ico" style={{background:"var(--lav)"}}>3</span>
            <div style={{flex:1}}>
              <b>Ordenar por:</b>{" "}
              <div className="row" style={{gap:8, marginTop:8}}>
                {["ninguno","nombre","edad"].map(o => (
                  <button key={o} className="btn"
                    style={{
                      padding:"6px 12px", fontSize:13,
                      background: order === o ? "var(--lav)" : "white"
                    }}
                    onClick={() => setOrder(o)}
                  >{o}</button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col" style={{flex:"1 1 360px", minWidth:300}}>
          <div>
            <div style={{fontWeight:600, marginBottom:8}}>Tu consulta en SQL 🪄</div>
            <div className="code reveal" key={sql}>
              <span className="kw">SELECT</span>{" "}
              {cols.length === allCols.length ? "*" : cols.join(", ")}
              {"\n"}<span className="kw">FROM</span> amiguitos
              {(city !== "(todas)" || minAge > 0) && (<>
                {"\n"}<span className="kw">WHERE</span>{" "}
                {city !== "(todas)" && <>ciudad = <span className="str">'{city}'</span></>}
                {city !== "(todas)" && minAge > 0 && <> <span className="kw">AND</span> </>}
                {minAge > 0 && <>edad &gt;= <span className="num">{minAge}</span></>}
              </>)}
              {order !== "ninguno" && <>{"\n"}<span className="kw">ORDER BY</span> {order}</>}
              ;
            </div>
          </div>

          <div style={{marginTop:14}}>
            <div style={{fontWeight:600, marginBottom:8}}>Resultado ({result.length} {result.length === 1 ? "fila" : "filas"})</div>
            <div className="mini-table reveal" key={JSON.stringify(result)+cols.join()}>
              <div className="cap sky">⚡ resultado</div>
              <table>
                <thead>
                  <tr>{(cols.length ? cols : ["—"]).map(c => <th key={c}>{c}</th>)}</tr>
                </thead>
                <tbody>
                  {result.length === 0 ? (
                    <tr><td colSpan={Math.max(cols.length,1)} style={{textAlign:"center", padding:18, color:"var(--ink-soft)"}}>Sin resultados 🙃</td></tr>
                  ) : cols.length === 0 ? (
                    <tr><td style={{padding:18, color:"var(--ink-soft)"}}>Elige al menos una columna ☝️</td></tr>
                  ) : result.map(r => (
                    <tr key={r.id}>
                      {cols.map(c => <td key={c} className={c === "id" ? "pk" : ""}>{r[c]}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
window.Step8 = Step8;
