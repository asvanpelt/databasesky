// Step 10 — JOIN explicado + Playground SQL
function Step10(){
  // dataset
  const initialDB = {
    personas: {
      cols: ["id", "nombre", "ciudad"],
      rows: [
        { id: 1, nombre: "Lucía",   ciudad: "Lima" },
        { id: 2, nombre: "Mateo",   ciudad: "Bogotá" },
        { id: 3, nombre: "Sofía",   ciudad: "Lima" },
        { id: 4, nombre: "Diego",   ciudad: "Quito" },
      ],
    },
    mascotas: {
      cols: ["id", "nombre", "tipo", "duenoId"],
      rows: [
        { id: 10, nombre: "Bigotes", tipo: "🐱", duenoId: 1 },
        { id: 11, nombre: "Rex",     tipo: "🐶", duenoId: 2 },
        { id: 12, nombre: "Luna",    tipo: "🐰", duenoId: 3 },
        { id: 13, nombre: "Pepito",  tipo: "🐠", duenoId: 1 },
        { id: 14, nombre: "Coco",    tipo: "🦜", duenoId: 2 },
      ],
    },
  };

  const [db, setDB] = React.useState(() => JSON.parse(JSON.stringify(initialDB)));
  const [query, setQuery] = React.useState(
    "SELECT personas.nombre, mascotas.tipo, mascotas.nombre\nFROM personas\nJOIN mascotas ON mascotas.duenoId = personas.id;"
  );
  const [result, setResult] = React.useState(null);
  const [error, setError] = React.useState(null);

  const presets = [
    { lab:"Todos los amigos", q:"SELECT * FROM personas;" },
    { lab:"Filtro WHERE", q:"SELECT nombre, ciudad FROM personas\nWHERE ciudad = 'Lima';" },
    { lab:"JOIN básico", q:"SELECT personas.nombre, mascotas.tipo, mascotas.nombre\nFROM personas\nJOIN mascotas ON mascotas.duenoId = personas.id;" },
    { lab:"ORDER + LIMIT", q:"SELECT nombre, ciudad FROM personas\nORDER BY nombre\nLIMIT 3;" },
    { lab:"INSERT", q:"INSERT INTO personas (id, nombre, ciudad)\nVALUES (5, 'Pablo', 'Lima');" },
    { lab:"UPDATE", q:"UPDATE personas SET ciudad = 'Cusco'\nWHERE id = 1;" },
    { lab:"DELETE", q:"DELETE FROM mascotas WHERE duenoId = 2;" },
  ];

  const run = () => {
    try {
      const r = runSQL(query, db, setDB);
      setResult(r);
      setError(null);
    } catch (e) {
      setError(e.message || String(e));
      setResult(null);
    }
  };

  const resetDB = () => {
    setDB(JSON.parse(JSON.stringify(initialDB)));
    setResult(null);
    setError(null);
  };

  // ----- visual JOIN illustration -----
  const [hi, setHi] = React.useState(null);
  return (
    <>
      <h1 className="step-title">JOIN: unir tablas como <span style={{color:"var(--lav-deep)"}}>piezas de Lego</span> 🧩</h1>
      <p className="step-lede">
        Cuando la información vive en varias tablas, usamos <b>JOIN</b> para unirlas por su llave.
        Es la operación más útil de SQL: te deja ver datos relacionados juntos.
      </p>

      {/* mini visual */}
      <div className="row" style={{gap:18, marginBottom:24, alignItems:"flex-start"}}>
        <div className="mini-table" style={{flex:"1 1 240px"}}>
          <div className="cap lav">👧 personas</div>
          <table>
            <thead><tr><th>id 🔑</th><th>nombre</th></tr></thead>
            <tbody>
              {initialDB.personas.rows.slice(0,3).map(p => (
                <tr key={p.id} className={hi === p.id ? "hl" : ""}
                  onMouseEnter={() => setHi(p.id)} onMouseLeave={() => setHi(null)}>
                  <td className="pk">{p.id}</td><td>{p.nombre}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{flex:"0 0 70px", alignSelf:"center", textAlign:"center", fontWeight:700, color:"var(--coral-deep)"}}>
          <div style={{fontSize:30}}>⊕</div>
          <div style={{fontSize:12, fontFamily:"var(--mono)"}}>JOIN</div>
        </div>
        <div className="mini-table" style={{flex:"1 1 280px"}}>
          <div className="cap coral">🐾 mascotas</div>
          <table>
            <thead><tr><th>id</th><th>nombre</th><th>duenoId</th></tr></thead>
            <tbody>
              {initialDB.mascotas.rows.slice(0,4).map(m => (
                <tr key={m.id} className={hi === m.duenoId ? "hl" : ""}
                  onMouseEnter={() => setHi(m.duenoId)} onMouseLeave={() => setHi(null)}>
                  <td className="pk">{m.id}</td><td>{m.tipo} {m.nombre}</td><td className="fk">{m.duenoId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{flex:"0 0 30px", alignSelf:"center", textAlign:"center", fontWeight:700}}>
          <div style={{fontSize:28}}>→</div>
        </div>
        <div className="mini-table" style={{flex:"1 1 280px"}}>
          <div className="cap sun">✨ resultado</div>
          <table>
            <thead><tr><th>persona</th><th>mascota</th></tr></thead>
            <tbody>
              <tr className={hi === 1 ? "hl" : ""}><td>Lucía</td><td>🐱 Bigotes</td></tr>
              <tr className={hi === 2 ? "hl" : ""}><td>Mateo</td><td>🐶 Rex</td></tr>
              <tr className={hi === 3 ? "hl" : ""}><td>Sofía</td><td>🐰 Luna</td></tr>
              <tr className={hi === 1 ? "hl" : ""}><td>Lucía</td><td>🐠 Pepito</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ---- playground ---- */}
      <div className="callout" style={{background:"#fff5d6", borderColor:"var(--sun-deep)", marginBottom:16}}>
        <span className="ico">🎮</span>
        <div>
          <b>¡Playground SQL!</b> Escribe consultas reales y prueba con esta mini-base. Soporta
          <span className="mono"> SELECT, INSERT, UPDATE, DELETE, JOIN, WHERE, ORDER BY, LIMIT</span>.
        </div>
      </div>

      <div className="preset-row">
        {presets.map(p => (
          <button key={p.lab} className="preset" onClick={() => setQuery(p.q)}>{p.lab}</button>
        ))}
        <button className="preset" style={{marginLeft:"auto", background:"var(--coral)"}}
          onClick={resetDB}>↺ Reset DB</button>
      </div>

      <div className="pg">
        <div className="col">
          <textarea
            value={query}
            onChange={e => setQuery(e.target.value)}
            spellCheck={false}
            placeholder="Escribe tu SQL aquí…"
          />
          <button className="btn primary" onClick={run} style={{alignSelf:"flex-start"}}>
            ▶ Ejecutar
          </button>
        </div>

        <div className={`pg-result ${error ? "err" : ""}`}>
          {error && (
            <div>
              <div style={{fontWeight:700, color:"var(--coral-deep)", marginBottom:6}}>⚠ Error</div>
              <div className="mono" style={{fontSize:13}}>{error}</div>
            </div>
          )}
          {!error && !result && (
            <div className="muted" style={{fontSize:14}}>
              Pulsa <b>▶ Ejecutar</b> o elige un preset para ver el resultado aquí.
            </div>
          )}
          {!error && result && result.kind === "rows" && (
            <div>
              <div style={{fontSize:12, color:"var(--ink-soft)", marginBottom:6}}>
                {result.rows.length} {result.rows.length === 1 ? "fila" : "filas"}
              </div>
              {result.rows.length === 0 ? (
                <div className="muted">Sin resultados.</div>
              ) : (
                <table style={{width:"100%", borderCollapse:"collapse", fontSize:13}}>
                  <thead>
                    <tr>
                      {result.cols.map(c => (
                        <th key={c} style={{textAlign:"left", padding:"6px 8px", background:"#fbf3df", borderBottom:"2px solid var(--line)"}}>{c}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {result.rows.map((r, i) => (
                      <tr key={i}>
                        {result.cols.map(c => (
                          <td key={c} style={{padding:"6px 8px", borderBottom:"1px dashed #d9d3c1"}}>{r[c] === undefined || r[c] === null ? <span className="muted">NULL</span> : String(r[c])}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
          {!error && result && result.kind === "ack" && (
            <div>
              <div style={{fontWeight:700, color:"var(--mint-deep)", marginBottom:6}}>✓ {result.message}</div>
              <div className="muted" style={{fontSize:13}}>La base de datos cambió. Prueba un SELECT para verla.</div>
            </div>
          )}
        </div>
      </div>

      <div className="row" style={{marginTop:22}}>
        <div className="callout" style={{flex:1, background:"#e0f7ec", borderColor:"var(--mint-deep)"}}>
          <span className="ico" style={{background:"var(--mint)"}}>🎓</span>
          <div>
            <b>¡Lo lograste!</b> Ya sabes qué es una base de datos, tablas, llaves, relaciones, normalización
            y las 4 operaciones CRUD. Sigue jugando con el playground — la mejor forma de aprender SQL
            es <i>escribiendo SQL</i>. 🚀
          </div>
        </div>
      </div>
    </>
  );
}
window.Step10 = Step10;

// ===========================================================
// Mini intérprete SQL educativo (no es un motor completo!)
// Soporta: SELECT [cols|*] FROM t [JOIN t2 ON a.x = b.y] [WHERE ...] [ORDER BY col [ASC|DESC]] [LIMIT n]
//          INSERT INTO t (c1, c2, ...) VALUES (v1, v2, ...)
//          UPDATE t SET c = v [, c2 = v2 ...] [WHERE ...]
//          DELETE FROM t [WHERE ...]
// WHERE soporta: AND, =, !=, <>, <, >, <=, >=, literales numéricos / 'string' / col / t.col
// ===========================================================
function runSQL(sqlRaw, db, setDB){
  let sql = sqlRaw.trim().replace(/;+\s*$/, "");
  if (!sql) throw new Error("Escribe una consulta primero.");

  const upper = sql.toUpperCase();
  if (upper.startsWith("SELECT")) return execSelect(sql, db);
  if (upper.startsWith("INSERT")) { const r = execInsert(sql, db, setDB); return r; }
  if (upper.startsWith("UPDATE")) { const r = execUpdate(sql, db, setDB); return r; }
  if (upper.startsWith("DELETE")) { const r = execDelete(sql, db, setDB); return r; }
  throw new Error("Solo soporto SELECT, INSERT, UPDATE y DELETE en este playground.");
}

// --- helpers ---
function splitTopLevel(s, sep){
  // simple split that ignores quoted strings.
  // For word-shaped separators (AND/OR), require word boundaries on both sides
  // so we don't match the substring inside identifiers. For symbol seps like ",",
  // no boundary check is needed.
  const needBoundary = /\w/.test(sep[0]) || /\w/.test(sep[sep.length - 1]);
  const out = []; let cur = ""; let inStr = false;
  for (let i = 0; i < s.length; i++){
    const c = s[i];
    if (c === "'") inStr = !inStr;
    const matches = !inStr
      && s.slice(i, i + sep.length).toUpperCase() === sep.toUpperCase()
      && (!needBoundary
        || (/\W/.test(s[i - 1] ?? " ") && /\W/.test(s[i + sep.length] ?? " ")));
    if (matches){
      out.push(cur); cur = ""; i += sep.length - 1;
    } else cur += c;
  }
  out.push(cur);
  return out;
}
function parseLiteral(tok, row){
  tok = tok.trim();
  if (tok === "") return undefined;
  if (/^'.*'$/.test(tok)) return tok.slice(1, -1);
  if (/^-?\d+(\.\d+)?$/.test(tok)) return Number(tok);
  if (/^(true|false)$/i.test(tok)) return tok.toLowerCase() === "true";
  if (/^null$/i.test(tok)) return null;
  // column reference
  if (tok.includes(".")){
    const [t, c] = tok.split(".");
    return row[t] ? row[t][c] : undefined;
  }
  // bare column: row may be a flat object or a multi-table row
  if (row && Object.prototype.hasOwnProperty.call(row, tok)) return row[tok];
  // search in nested
  for (const k of Object.keys(row || {})){
    if (row[k] && typeof row[k] === "object" && tok in row[k]) return row[k][tok];
  }
  throw new Error(`No reconozco "${tok}".`);
}
function evalWhere(whereStr, row){
  if (!whereStr) return true;
  const ands = splitTopLevel(whereStr, "AND");
  return ands.every(part => {
    const m = part.trim().match(/^(.+?)\s*(<=|>=|!=|<>|=|<|>)\s*(.+)$/);
    if (!m) throw new Error(`No entiendo la condición: "${part.trim()}"`);
    const [, l, op, r] = m;
    const lv = parseLiteral(l, row), rv = parseLiteral(r, row);
    switch (op) {
      case "=":  return lv == rv;
      case "!=":
      case "<>": return lv != rv;
      case "<":  return lv <  rv;
      case ">":  return lv >  rv;
      case "<=": return lv <= rv;
      case ">=": return lv >= rv;
    }
    return false;
  });
}

function execSelect(sql, db){
  // grab clauses
  const re = /^SELECT\s+(.+?)\s+FROM\s+(\w+)(?:\s+JOIN\s+(\w+)\s+ON\s+(.+?))?(?:\s+WHERE\s+(.+?))?(?:\s+ORDER\s+BY\s+(.+?))?(?:\s+LIMIT\s+(\d+))?\s*$/is;
  const m = sql.match(re);
  if (!m) throw new Error("Estructura SELECT inválida.\nFormato: SELECT cols FROM tabla [JOIN ... ON ...] [WHERE ...] [ORDER BY ...] [LIMIT n]");
  const [, colsRaw, t1, t2, onCond, whereCond, orderRaw, limit] = m;
  if (!db[t1]) throw new Error(`No existe la tabla "${t1}".`);
  if (t2 && !db[t2]) throw new Error(`No existe la tabla "${t2}".`);

  // build row stream
  let stream;
  if (t2) {
    stream = [];
    for (const a of db[t1].rows) for (const b of db[t2].rows){
      const composite = { [t1]: a, [t2]: b, ...a, ...b }; // flat + nested
      if (evalWhere(onCond, composite)) stream.push(composite);
    }
  } else {
    stream = db[t1].rows.map(r => ({ [t1]: r, ...r }));
  }

  if (whereCond) stream = stream.filter(r => evalWhere(whereCond, r));

  if (orderRaw){
    const ob = orderRaw.trim().split(/\s+/);
    const col = ob[0], dir = (ob[1] || "ASC").toUpperCase();
    stream.sort((x, y) => {
      const xv = parseLiteral(col, x), yv = parseLiteral(col, y);
      if (xv === yv) return 0;
      const cmp = xv < yv ? -1 : 1;
      return dir === "DESC" ? -cmp : cmp;
    });
  }

  if (limit) stream = stream.slice(0, Number(limit));

  // resolve cols
  let cols, projected;
  const expandStar = () => {
    if (t2) return [...db[t1].cols.map(c => `${t1}.${c}`), ...db[t2].cols.map(c => `${t2}.${c}`)];
    return db[t1].cols.slice();
  };
  if (colsRaw.trim() === "*") cols = expandStar();
  else cols = splitTopLevel(colsRaw, ",").map(s => s.trim());

  projected = stream.map(r => {
    const out = {};
    cols.forEach(c => {
      if (c === "*") return;
      if (c.includes(".")){
        const [tt, cc] = c.split(".");
        out[c] = r[tt] ? r[tt][cc] : undefined;
      } else {
        out[c] = parseLiteral(c, r);
      }
    });
    return out;
  });

  return { kind: "rows", cols, rows: projected };
}

function execInsert(sql, db, setDB){
  const m = sql.match(/^INSERT\s+INTO\s+(\w+)\s*\(([^)]+)\)\s*VALUES\s*\(([^)]+)\)\s*$/is);
  if (!m) throw new Error("INSERT inválido.\nFormato: INSERT INTO tabla (c1, c2) VALUES (v1, v2)");
  const [, t, colsRaw, valsRaw] = m;
  if (!db[t]) throw new Error(`No existe la tabla "${t}".`);
  const cols = colsRaw.split(",").map(s => s.trim());
  const vals = splitTopLevel(valsRaw, ",").map(s => parseLiteral(s.trim(), {}));
  if (cols.length !== vals.length) throw new Error("La cantidad de columnas y valores no coincide.");
  const row = {};
  cols.forEach((c, i) => { row[c] = vals[i]; });

  setDB(prev => {
    const next = { ...prev, [t]: { ...prev[t], rows: [...prev[t].rows, row] } };
    return next;
  });
  return { kind: "ack", message: `1 fila insertada en ${t}.` };
}

function execUpdate(sql, db, setDB){
  const m = sql.match(/^UPDATE\s+(\w+)\s+SET\s+(.+?)(?:\s+WHERE\s+(.+))?\s*$/is);
  if (!m) throw new Error("UPDATE inválido.\nFormato: UPDATE tabla SET col = val [WHERE ...]");
  const [, t, setRaw, whereCond] = m;
  if (!db[t]) throw new Error(`No existe la tabla "${t}".`);
  const sets = splitTopLevel(setRaw, ",").map(s => {
    const [col, ...rest] = s.split("=");
    return { col: col.trim(), val: parseLiteral(rest.join("=").trim(), {}) };
  });

  let count = 0;
  setDB(prev => {
    const newRows = prev[t].rows.map(r => {
      if (evalWhere(whereCond, r)){
        count++;
        const copy = { ...r };
        sets.forEach(({col, val}) => copy[col] = val);
        return copy;
      }
      return r;
    });
    return { ...prev, [t]: { ...prev[t], rows: newRows } };
  });
  // count is computed during setDB callback; in React strict mode this may run twice, but it's just a label
  return { kind: "ack", message: `Filas actualizadas en ${t}.` };
}

function execDelete(sql, db, setDB){
  const m = sql.match(/^DELETE\s+FROM\s+(\w+)(?:\s+WHERE\s+(.+))?\s*$/is);
  if (!m) throw new Error("DELETE inválido.\nFormato: DELETE FROM tabla [WHERE ...]");
  const [, t, whereCond] = m;
  if (!db[t]) throw new Error(`No existe la tabla "${t}".`);
  setDB(prev => {
    const kept = prev[t].rows.filter(r => !evalWhere(whereCond, r));
    return { ...prev, [t]: { ...prev[t], rows: kept } };
  });
  return { kind: "ack", message: `Filas eliminadas de ${t}.` };
}
