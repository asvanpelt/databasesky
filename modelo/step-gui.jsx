// Modelo · Step GUI — Crear tablas con el modo gráfico de DB Browser
function ModeloStepGUI(){
  // Interactive recreation of DB Browser for SQLite's "Edit Table Definition" dialog.
  // The user clicks add field, types names, picks types, toggles flags — and sees the SQL update live.

  const TYPES = ["INTEGER","TEXT","REAL","BLOB","NUMERIC","DATE","DATETIME"];
  const blank = () => ({ id: Math.random().toString(36).slice(2,7), name:"", type:"TEXT", nn:false, pk:false, ai:false, u:false, def:"", chk:"" });

  // Pre-loaded as a guided exercise: the "menu_cafeteria" table.
  const [tableName, setTableName] = React.useState("menu_cafeteria");
  const [fields, setFields] = React.useState([
    { id:"f1", name:"id",          type:"INTEGER", nn:true,  pk:true,  ai:true,  u:false, def:"",     chk:"" },
    { id:"f2", name:"fecha",       type:"DATE",    nn:true,  pk:false, ai:false, u:false, def:"",     chk:"" },
    { id:"f3", name:"comida",      type:"TEXT",    nn:true,  pk:false, ai:false, u:false, def:"",     chk:"" },
    { id:"f4", name:"descripcion", type:"TEXT",    nn:false, pk:false, ai:false, u:false, def:"",     chk:"" },
  ]);
  const [sel, setSel] = React.useState(0);

  const updField = (id, patch) => setFields(fs => fs.map(f => f.id === id ? { ...f, ...patch } : f));
  const addField = () => { const f = blank(); setFields(fs => [...fs, f]); setSel(fields.length); };
  const removeField = (id) => setFields(fs => fs.filter(f => f.id !== id));
  const moveField = (id, dir) => {
    setFields(fs => {
      const i = fs.findIndex(f => f.id === id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= fs.length) return fs;
      const copy = [...fs]; [copy[i], copy[j]] = [copy[j], copy[i]];
      return copy;
    });
  };

  // generate live SQL like DB Browser does
  const sql = React.useMemo(() => {
    if (!tableName || fields.length === 0) return "-- Define al menos un campo…";
    const lines = fields.map((f, i) => {
      const parts = [];
      parts.push(`"${f.name || "campo_" + (i+1)}"`);
      parts.push(f.type);
      if (f.pk) parts.push("PRIMARY KEY");
      if (f.ai) parts.push("AUTOINCREMENT");
      if (f.nn) parts.push("NOT NULL");
      if (f.u)  parts.push("UNIQUE");
      if (f.def) parts.push(`DEFAULT ${/^[\d.]+$/.test(f.def) ? f.def : `'${f.def}'`}`);
      if (f.chk) parts.push(`CHECK (${f.chk})`);
      return "  " + parts.join(" ");
    });
    return `CREATE TABLE "${tableName}" (\n${lines.join(",\n")}\n);`;
  }, [tableName, fields]);

  const selected = fields[sel];

  return (
    <>
      <h1 className="step-title">Crear tablas en modo <span style={{color:"var(--sky-deep)"}}>gráfico</span> (sin escribir SQL).</h1>
      <p className="step-lede">
        DB Browser tiene un diálogo visual llamado <b>"Edit Table Definition"</b> que arma el{" "}
        <span className="mono">CREATE TABLE</span> por ti mientras agregas campos. Aquí abajo está esa pantalla,
        recreada e interactiva. Haz clic en una fila, cambia tipos, agrega campos — el SQL se genera solo.
      </p>

      <div className="callout" style={{marginBottom: 18, background:"#dff0ff", borderColor:"var(--sky-deep)"}}>
        <span className="ico" style={{background:"var(--sky)"}}>👇</span>
        <div>
          <b>Para abrirlo en DB Browser real:</b> menú <b>Edit</b> → <b>Create Table…</b> (o pestaña{" "}
          <i>Database Structure</i> → botón <span className="mono">Create Table</span>).
        </div>
      </div>

      {/* ===== Fake DB Browser window ===== */}
      <div style={{
        border:"3px solid var(--line)", borderRadius: 12,
        boxShadow:"var(--shadow-lg)", overflow:"hidden",
        background:"#f0eada"
      }}>
        {/* window title bar */}
        <div style={{
          background:"#e5dec5", padding:"8px 12px",
          borderBottom:"2px solid var(--line)",
          display:"flex", alignItems:"center", gap: 10
        }}>
          <div style={{display:"flex", gap:6}}>
            <span style={{width:12, height:12, borderRadius:"50%", background:"#ff5f57", border:"1.5px solid var(--line)"}}></span>
            <span style={{width:12, height:12, borderRadius:"50%", background:"#febc2e", border:"1.5px solid var(--line)"}}></span>
            <span style={{width:12, height:12, borderRadius:"50%", background:"#28c840", border:"1.5px solid var(--line)"}}></span>
          </div>
          <span style={{fontFamily:"var(--mono)", fontSize:12, fontWeight:600}}>Edit Table Definition</span>
        </div>

        <div style={{padding: 16, background: "#fbf3df"}}>
          {/* table name field */}
          <div style={{display:"flex", alignItems:"center", gap:10, marginBottom:12}}>
            <label style={{fontWeight:600, fontSize:13, minWidth:80}}>Table:</label>
            <input
              value={tableName}
              onChange={e => setTableName(e.target.value)}
              style={{
                fontFamily:"var(--mono)", fontSize:14,
                padding:"6px 10px",
                border:"2px solid var(--line)", borderRadius:6,
                background:"white", flex: 1, maxWidth: 280, outline:"none"
              }}
            />
          </div>

          {/* fields header */}
          <div style={{
            display:"grid",
            gridTemplateColumns:"22px minmax(120px, 1.6fr) 110px 40px 40px 40px 40px 100px 110px 40px",
            gap: 6, alignItems:"center",
            fontSize: 11, fontWeight: 700, color: "var(--ink-soft)",
            textTransform: "uppercase", letterSpacing: ".04em",
            padding: "6px 8px",
            borderBottom: "2px solid var(--line)",
            background: "#efe6c8"
          }}>
            <span></span>
            <span>Name</span>
            <span>Type</span>
            <span title="NOT NULL">NN</span>
            <span title="PRIMARY KEY">PK</span>
            <span title="AUTOINCREMENT">AI</span>
            <span title="UNIQUE">U</span>
            <span>Default</span>
            <span>Check</span>
            <span></span>
          </div>

          {/* field rows */}
          {fields.map((f, i) => (
            <div key={f.id}
              onClick={() => setSel(i)}
              style={{
                display:"grid",
                gridTemplateColumns:"22px minmax(120px, 1.6fr) 110px 40px 40px 40px 40px 100px 110px 40px",
                gap: 6, alignItems:"center",
                padding: "6px 8px",
                background: sel === i ? "#fff5d6" : "transparent",
                borderBottom: "1px solid rgba(34,34,59,.1)",
                cursor: "pointer",
              }}
            >
              <span style={{fontFamily:"var(--mono)", color:"var(--ink-soft)", fontSize: 12, textAlign:"right"}}>{i+1}</span>
              <input value={f.name} onChange={e => updField(f.id, { name: e.target.value })}
                placeholder="nombre_campo"
                onClick={e => e.stopPropagation()}
                style={inputStyle}/>
              <select value={f.type} onChange={e => updField(f.id, { type: e.target.value })}
                onClick={e => e.stopPropagation()}
                style={{...inputStyle, fontWeight:600}}>
                {TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
              <CheckBox checked={f.nn} onChange={v => updField(f.id, { nn: v })} />
              <CheckBox checked={f.pk} onChange={v => updField(f.id, { pk: v, nn: v ? true : f.nn })} />
              <CheckBox checked={f.ai} onChange={v => updField(f.id, { ai: v, pk: v ? true : f.pk })} disabled={f.type !== "INTEGER"} />
              <CheckBox checked={f.u}  onChange={v => updField(f.id, { u: v })} />
              <input value={f.def} onChange={e => updField(f.id, { def: e.target.value })}
                onClick={e => e.stopPropagation()}
                placeholder="—" style={inputStyle}/>
              <input value={f.chk} onChange={e => updField(f.id, { chk: e.target.value })}
                onClick={e => e.stopPropagation()}
                placeholder="—" style={inputStyle}/>
              <button onClick={e => { e.stopPropagation(); removeField(f.id); }}
                title="Eliminar campo"
                style={{
                  background:"transparent", border:"none", cursor:"pointer",
                  color:"var(--coral-deep)", fontSize:16, fontWeight:700, padding: 0
                }}>×</button>
            </div>
          ))}

          {/* toolbar */}
          <div style={{display:"flex", gap: 8, marginTop: 12, paddingTop: 10, borderTop:"2px solid var(--line)"}}>
            <button className="btn" onClick={addField} style={{padding:"6px 12px", fontSize:13, background:"var(--mint)"}}>
              ＋ Add field
            </button>
            <button className="btn" onClick={() => selected && moveField(selected.id, -1)} style={{padding:"6px 12px", fontSize:13}}>
              ↑ Move up
            </button>
            <button className="btn" onClick={() => selected && moveField(selected.id, 1)} style={{padding:"6px 12px", fontSize:13}}>
              ↓ Move down
            </button>
            <div style={{flex:1}} />
            <button className="btn" style={{padding:"6px 14px", fontSize:13}}>Cancel</button>
            <button className="btn primary" style={{padding:"6px 14px", fontSize:13}}>OK</button>
          </div>
        </div>

        {/* SQL preview area (DB Browser shows this at the bottom of the dialog) */}
        <div style={{borderTop:"2px solid var(--line)", background:"#22223b", padding: 12}}>
          <div style={{
            color:"#c6c6d4", fontSize: 11, fontFamily: "var(--mono)",
            marginBottom: 6, fontWeight: 600
          }}>
            ▸ SQL preview (en DB Browser este recuadro vive en la parte inferior del diálogo)
          </div>
          <pre style={{
            margin: 0, color: "#f6f4ed", fontFamily: "var(--mono)", fontSize: 13,
            lineHeight: 1.55, whiteSpace:"pre", overflowX:"auto"
          }}>
            <SqlHighlight code={sql} />
          </pre>
        </div>
      </div>

      <div className="row" style={{marginTop: 22, gap: 18}}>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--mint)"}}>NN</span>
          <div><b>NN = NOT NULL</b>: el campo no puede quedar vacío. Marca esto para todo lo obligatorio.</div>
        </div>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--sun)"}}>PK</span>
          <div><b>PK = PRIMARY KEY</b>: identifica de forma única. <b>AI</b> (AutoIncrement) hace que SQLite asigne el número solo.</div>
        </div>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--sky)"}}>U</span>
          <div><b>U = UNIQUE</b>: el valor no se puede repetir entre filas (ej: email).</div>
        </div>
      </div>

      <div className="callout" style={{marginTop: 14, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
        <span className="ico">🧪</span>
        <div>
          <b>Práctica rápida:</b> agrega un campo nuevo <span className="mono">calorias</span> de tipo <span className="mono">INTEGER</span> con
          un <b>CHECK</b> que diga <span className="mono">calorias &gt;= 0</span>. Mira cómo aparece en el SQL de abajo — eso es lo que DB Browser ejecuta
          al pulsar <b>OK</b>.
        </div>
      </div>

      <div className="callout" style={{marginTop: 14, background:"#ede2ff", borderColor:"var(--lav-deep)"}}>
        <span className="ico" style={{background:"var(--lav)"}}>⚖️</span>
        <div>
          <b>¿Cuándo gráfico vs SQL?</b> El modo gráfico es genial para <i>aprender</i> y para <i>tablas simples</i>.
          Cuando necesites <b>FOREIGN KEY</b>, varias <b>CHECK</b> complejas o crear muchas tablas a la vez,
          el SQL es más rápido. Lo bueno: <b>los dos generan el mismo resultado</b>.
        </div>
      </div>
    </>
  );
}
window.ModeloStepGUI = ModeloStepGUI;

const inputStyle = {
  fontFamily:"var(--mono)", fontSize: 12,
  border:"1.5px solid var(--ink-soft)", borderRadius: 4,
  padding: "3px 6px", background: "white",
  outline:"none", width: "100%", minWidth: 0,
};

function CheckBox({ checked, onChange, disabled }){
  return (
    <button
      onClick={e => { e.stopPropagation(); if (!disabled) onChange(!checked); }}
      disabled={disabled}
      style={{
        width: 22, height: 22, padding: 0,
        border: "2px solid var(--line)",
        borderRadius: 4,
        background: disabled ? "#eee" : (checked ? "var(--sun)" : "white"),
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.4 : 1,
        display: "grid", placeItems: "center",
        fontSize: 13, fontWeight: 700, fontFamily: "var(--mono)",
        margin: "0 auto"
      }}
    >{checked ? "✓" : ""}</button>
  );
}
