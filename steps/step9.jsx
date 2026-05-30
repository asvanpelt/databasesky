// Step 9 — INSERT / UPDATE / DELETE en vivo
function Step9(){
  const initial = [
    { id:1, nombre:"Lucía", edad: 9 },
    { id:2, nombre:"Mateo", edad:11 },
    { id:3, nombre:"Sofía", edad: 8 },
  ];
  const [rows, setRows] = React.useState(initial);
  const [op, setOp] = React.useState("INSERT");
  const [highlight, setHighlight] = React.useState(null); // id

  // INSERT state
  const [insNombre, setInsNombre] = React.useState("Pablo");
  const [insEdad, setInsEdad] = React.useState(9);

  // UPDATE state
  const [updId, setUpdId] = React.useState(1);
  const [updEdad, setUpdEdad] = React.useState(10);

  // DELETE state
  const [delId, setDelId] = React.useState(2);

  const reset = () => { setRows(initial); setHighlight(null); };

  const doInsert = () => {
    const nextId = Math.max(0, ...rows.map(r => r.id)) + 1;
    setRows(rs => [...rs, { id: nextId, nombre: insNombre, edad: Number(insEdad) }]);
    setHighlight(nextId);
    setTimeout(() => setHighlight(null), 1600);
  };
  const doUpdate = () => {
    setRows(rs => rs.map(r => r.id === Number(updId) ? { ...r, edad: Number(updEdad) } : r));
    setHighlight(Number(updId));
    setTimeout(() => setHighlight(null), 1600);
  };
  const doDelete = () => {
    setHighlight(Number(delId));
    setTimeout(() => {
      setRows(rs => rs.filter(r => r.id !== Number(delId)));
      setHighlight(null);
    }, 500);
  };

  const sql = op === "INSERT"
    ? `INSERT INTO amiguitos (nombre, edad)\nVALUES ('${insNombre}', ${insEdad});`
    : op === "UPDATE"
    ? `UPDATE amiguitos\nSET edad = ${updEdad}\nWHERE id = ${updId};`
    : `DELETE FROM amiguitos\nWHERE id = ${delId};`;

  return (
    <>
      <h1 className="step-title">Insertar, cambiar y <span style={{color:"var(--coral-deep)"}}>borrar</span>.</h1>
      <p className="step-lede">
        Elige una acción, llena los datos y mira cómo cambia la tabla en vivo.
        La consulta SQL se arma sola — esa misma frase es la que escribirías en una base de datos real.
      </p>

      <div className="row" style={{gap:18, alignItems:"flex-start"}}>
        <div className="col" style={{flex:"1 1 360px", minWidth:300}}>
          <div className="row" style={{gap:8}}>
            {["INSERT","UPDATE","DELETE"].map(o => (
              <button key={o} className="btn"
                onClick={() => setOp(o)}
                style={{
                  flex:1,
                  background: op === o
                    ? (o === "INSERT" ? "var(--mint)" : o === "UPDATE" ? "var(--sun)" : "var(--coral)")
                    : "white"
                }}
              >{o}</button>
            ))}
          </div>

          {op === "INSERT" && (
            <div className="callout reveal" style={{background:"white"}}>
              <span className="ico" style={{background:"var(--mint)"}}>➕</span>
              <div style={{flex:1}}>
                <b>Crear una nueva fila</b>
                <div className="row" style={{gap:8, marginTop:8, alignItems:"center"}}>
                  <label style={{fontSize:13}}>nombre</label>
                  <input className="btn" style={{padding:"6px 10px", fontSize:13, fontFamily:"var(--mono)"}}
                    value={insNombre} onChange={e => setInsNombre(e.target.value)} />
                  <label style={{fontSize:13}}>edad</label>
                  <input type="number" className="btn" style={{padding:"6px 10px", fontSize:13, width:80, fontFamily:"var(--mono)"}}
                    value={insEdad} onChange={e => setInsEdad(e.target.value)} />
                </div>
                <button className="btn primary" style={{marginTop:10}} onClick={doInsert}>Ejecutar INSERT ➕</button>
              </div>
            </div>
          )}

          {op === "UPDATE" && (
            <div className="callout reveal" style={{background:"white"}}>
              <span className="ico" style={{background:"var(--sun)"}}>✏️</span>
              <div style={{flex:1}}>
                <b>Cambiar la edad de un amigo</b>
                <div className="row" style={{gap:8, marginTop:8, alignItems:"center"}}>
                  <label style={{fontSize:13}}>id</label>
                  <select className="btn" style={{padding:"6px 10px", fontSize:13}}
                    value={updId} onChange={e => setUpdId(+e.target.value)}>
                    {rows.map(r => <option key={r.id} value={r.id}>{r.id} — {r.nombre}</option>)}
                  </select>
                  <label style={{fontSize:13}}>nueva edad</label>
                  <input type="number" className="btn" style={{padding:"6px 10px", fontSize:13, width:80, fontFamily:"var(--mono)"}}
                    value={updEdad} onChange={e => setUpdEdad(e.target.value)} />
                </div>
                <button className="btn primary" style={{marginTop:10}} onClick={doUpdate}>Ejecutar UPDATE ✏️</button>
              </div>
            </div>
          )}

          {op === "DELETE" && (
            <div className="callout reveal" style={{background:"white"}}>
              <span className="ico" style={{background:"var(--coral)"}}>🗑️</span>
              <div style={{flex:1}}>
                <b>Borrar una fila</b>
                <div className="row" style={{gap:8, marginTop:8, alignItems:"center"}}>
                  <label style={{fontSize:13}}>id</label>
                  <select className="btn" style={{padding:"6px 10px", fontSize:13}}
                    value={delId} onChange={e => setDelId(+e.target.value)}>
                    {rows.map(r => <option key={r.id} value={r.id}>{r.id} — {r.nombre}</option>)}
                  </select>
                </div>
                <div className="callout" style={{marginTop:10, background:"#ffe1db", borderColor:"var(--coral-deep)", padding:"8px 12px"}}>
                  <span className="ico" style={{background:"var(--coral)", width:24, height:24}}>!</span>
                  <div style={{fontSize:13}}>Sin <b>WHERE</b>, ¡DELETE borraría TODA la tabla!</div>
                </div>
                <button className="btn primary" style={{marginTop:10, background:"var(--coral)"}} onClick={doDelete}>Ejecutar DELETE 🗑️</button>
              </div>
            </div>
          )}

          <button className="btn ghost" onClick={reset} style={{alignSelf:"flex-start"}}>↺ Reiniciar tabla</button>
        </div>

        <div className="col" style={{flex:"1 1 360px", minWidth:300}}>
          <div className="code reveal" key={sql}>
            {sql.split("\n").map((ln, i) => (
              <div key={i}>
                {ln.split(/(\b(?:INSERT|INTO|VALUES|UPDATE|SET|DELETE|FROM|WHERE)\b|'[^']*'|\b\d+\b)/g).map((tok, j) => {
                  if (/^(INSERT|INTO|VALUES|UPDATE|SET|DELETE|FROM|WHERE)$/.test(tok)) return <span key={j} className="kw">{tok}</span>;
                  if (/^'.*'$/.test(tok)) return <span key={j} className="str">{tok}</span>;
                  if (/^\d+$/.test(tok)) return <span key={j} className="num">{tok}</span>;
                  return tok;
                })}
              </div>
            ))}
          </div>

          <div style={{marginTop:14}}>
            <div style={{fontWeight:600, marginBottom:8}}>Tabla <span className="mono">amiguitos</span></div>
            <div className="mini-table">
              <div className="cap mint">🎒 amiguitos</div>
              <table>
                <thead><tr><th>id</th><th>nombre</th><th>edad</th></tr></thead>
                <tbody>
                  {rows.map(r => (
                    <tr key={r.id} className={highlight === r.id ? "hl" : ""}>
                      <td className="pk">{r.id}</td>
                      <td>{r.nombre}</td>
                      <td>{r.edad}</td>
                    </tr>
                  ))}
                  {rows.length === 0 && <tr><td colSpan="3" style={{textAlign:"center", padding:16, color:"var(--ink-soft)"}}>Tabla vacía. Pulsa <b>↺ Reiniciar</b>.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
window.Step9 = Step9;
