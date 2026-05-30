// Taller en papel — diseña tu propia base de datos
const { useState, useEffect, useMemo, useRef } = React;

const TYPES = ["INT", "TEXT", "DECIMAL", "BOOLEAN", "DATE", "TIME", "JSON"];

const THEMES = {
  discord: {
    emoji: "🎮",
    name: "Servidor de Discord",
    desc: "Administra un server: usuarios, canales, roles, mensajes.",
    suggestedEntities: ["usuarios", "canales", "roles", "mensajes", "servidores", "eventos"],
    starter: () => ({
      tables: [
        {
          id: t1(), name: "usuarios", color: "lav", emoji: "👤",
          cols: [
            col("id", "INT", true),
            col("username", "TEXT"),
            col("avatar_url", "TEXT"),
            col("fecha_ingreso", "DATE"),
          ],
        },
        {
          id: t1(), name: "canales", color: "sky", emoji: "💬",
          cols: [
            col("id", "INT", true),
            col("nombre", "TEXT"),
            col("tipo", "TEXT"),
            col("es_privado", "BOOLEAN"),
          ],
        },
        {
          id: t1(), name: "mensajes", color: "coral", emoji: "✉️",
          cols: [
            col("id", "INT", true),
            col("contenido", "TEXT"),
            col("autor_id", "INT"),
            col("canal_id", "INT"),
            col("fecha", "DATE"),
          ],
        },
      ],
      relations: [
        { id: t1(), fromTable: "mensajes", fromCol: "autor_id", toTable: "usuarios", toCol: "id" },
        { id: t1(), fromTable: "mensajes", fromCol: "canal_id", toTable: "canales", toCol: "id" },
      ],
      questions: [
        { id: t1(), q: "¿Cuántos mensajes envió cada usuario este mes?", sql: "" },
        { id: t1(), q: "¿Cuál es el canal más activo?", sql: "" },
        { id: t1(), q: "Lista los usuarios que se unieron en la última semana", sql: "" },
      ],
    }),
  },
  minecraft: {
    emoji: "⛏️",
    name: "Minecraft (seguimiento de partidas)",
    desc: "Rastrea jugadores, partidas, mundos, muertes y logros.",
    suggestedEntities: ["jugadores", "partidas", "mundos", "muertes", "items", "logros"],
    starter: () => ({
      tables: [
        {
          id: t1(), name: "jugadores", color: "mint", emoji: "🧍",
          cols: [
            col("id", "INT", true),
            col("nick", "TEXT"),
            col("nivel", "INT"),
            col("registro", "DATE"),
          ],
        },
        {
          id: t1(), name: "mundos", color: "sun", emoji: "🌍",
          cols: [
            col("id", "INT", true),
            col("nombre", "TEXT"),
            col("modo", "TEXT"),
            col("dificultad", "TEXT"),
          ],
        },
        {
          id: t1(), name: "partidas", color: "lav", emoji: "🎮",
          cols: [
            col("id", "INT", true),
            col("jugador_id", "INT"),
            col("mundo_id", "INT"),
            col("inicio", "DATE"),
            col("fin", "DATE"),
            col("bloques_puestos", "INT"),
          ],
        },
        {
          id: t1(), name: "muertes", color: "coral", emoji: "💀",
          cols: [
            col("id", "INT", true),
            col("partida_id", "INT"),
            col("causa", "TEXT"),
            col("hora", "TIME"),
          ],
        },
      ],
      relations: [
        { id: t1(), fromTable: "partidas", fromCol: "jugador_id", toTable: "jugadores", toCol: "id" },
        { id: t1(), fromTable: "partidas", fromCol: "mundo_id",   toTable: "mundos",     toCol: "id" },
        { id: t1(), fromTable: "muertes",  fromCol: "partida_id", toTable: "partidas",   toCol: "id" },
      ],
      questions: [
        { id: t1(), q: "¿Qué jugador tiene más muertes?", sql: "" },
        { id: t1(), q: "¿Cuántas partidas se han jugado en cada mundo?", sql: "" },
        { id: t1(), q: "Lista las últimas 5 partidas con su jugador y mundo", sql: "" },
      ],
    }),
  },
  blank: {
    emoji: "📝",
    name: "Tema libre",
    desc: "Empieza desde cero con un tema propio.",
    suggestedEntities: [],
    starter: () => ({
      tables: [{
        id: t1(), name: "mi_tabla", color: "mint", emoji: "📒",
        cols: [ col("id", "INT", true), col("nombre", "TEXT") ],
      }],
      relations: [],
      questions: [
        { id: t1(), q: "", sql: "" },
        { id: t1(), q: "", sql: "" },
      ],
    }),
  },
};

let _id = 1;
function t1(){ return ++_id; }
function col(name, type = "TEXT", pk = false){ return { id: t1(), name, type, pk }; }
const COLORS = ["mint", "lav", "sky", "coral", "sun", "rose"];

// -------- main app --------
function Taller(){
  const [theme, setTheme] = useState("discord");
  const [state, setState] = useState(() => loadOrStart("discord"));

  // load from storage on first mount per theme; persist on change
  useEffect(() => {
    const fromLs = localStorage.getItem("taller:" + theme);
    if (fromLs){
      try { setState(JSON.parse(fromLs)); return; } catch {}
    }
    setState(THEMES[theme].starter());
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("taller:" + theme, JSON.stringify(state));
  }, [state, theme]);

  const t = THEMES[theme];

  const resetTheme = () => {
    if (!confirm("¿Reiniciar este taller? Se perderá lo que hayas escrito.")) return;
    localStorage.removeItem("taller:" + theme);
    setState(THEMES[theme].starter());
  };

  return (
    <div className="taller">
      <div className="tbar no-print">
        <a href="index.html" className="home">← Volver al inicio</a>
        <span className="crumb">Taller 02 · En papel ✏️</span>
        <div className="actions">
          <button className="btn clear" onClick={resetTheme}>↺ Reiniciar</button>
          <button className="btn print" onClick={() => window.print()}>🖨 Imprimir / PDF</button>
        </div>
      </div>

      <div className="sheet">
        <h1>Diseña tu propia base de datos</h1>
        <div className="sub">
          Llena este taller paso a paso. Puedes escribir aquí o imprimirlo y hacerlo a mano —
          lo importante es <b>pensar</b> qué guardar, cómo organizarlo y qué preguntas querrás responder.
          Todo se guarda en tu navegador automáticamente.
        </div>

        {/* ---- Step 1: theme ---- */}
        <section className="section">
          <div className="sec-head">
            <div className="sec-num">1</div>
            <h2>Elige un tema</h2>
            <div className="hint">empecemos →</div>
          </div>
          <div className="theme-grid">
            {Object.entries(THEMES).map(([k, v]) => (
              <button key={k} className={`theme-card ${theme === k ? "active" : ""}`}
                onClick={() => setTheme(k)}>
                <div className="big">{v.emoji}</div>
                <div className="name">{v.name}</div>
                <div className="desc">{v.desc}</div>
              </button>
            ))}
          </div>
        </section>

        <BrainstormSection theme={t} state={state} setState={setState} />

        <TablesSection state={state} setState={setState} />

        <RelationsSection state={state} setState={setState} />

        <QuestionsSection theme={t} state={state} setState={setState} />

        <div className="section">
          <div className="sec-head">
            <div className="sec-num sky">6</div>
            <h2>Reflexión final ✨</h2>
            <div className="hint">¡felicidades!</div>
          </div>
          <div className="tip">
            <span className="ico">🎓</span>
            <div>
              ¿Qué tabla fue más difícil de pensar? ¿Hay algo que repetiste en varias tablas
              y podrías <span className="scribble">copiar y pegar</span> mover a una tabla aparte?
              Esa es la magia de <b>normalizar</b>. Cuando tengas tu diseño, ve al{" "}
              <a href="curso.html#10" style={{color:"var(--coral-deep)", fontWeight:700}}>playground SQL del curso</a>{" "}
              y prueba escribir las consultas en serio.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function loadOrStart(theme){
  try {
    const fromLs = localStorage.getItem("taller:" + theme);
    if (fromLs) return JSON.parse(fromLs);
  } catch {}
  return THEMES[theme].starter();
}

// ---------- sections ----------

function BrainstormSection({ theme, state, setState }){
  const [entities, setEntities] = useState(() =>
    JSON.parse(localStorage.getItem("brainstorm:" + theme.name) || "null") || theme.suggestedEntities.slice(0, 3)
  );
  const [draft, setDraft] = useState("");

  useEffect(() => {
    setEntities(JSON.parse(localStorage.getItem("brainstorm:" + theme.name) || "null") || theme.suggestedEntities.slice(0, 3));
  }, [theme.name]);

  useEffect(() => {
    localStorage.setItem("brainstorm:" + theme.name, JSON.stringify(entities));
  }, [entities, theme.name]);

  const add = (val) => {
    const v = val.trim().toLowerCase().replace(/\s+/g, "_");
    if (!v || entities.includes(v)) return;
    setEntities(es => [...es, v]);
  };
  const remove = (v) => setEntities(es => es.filter(e => e !== v));

  const unusedSuggestions = theme.suggestedEntities.filter(s => !entities.includes(s));

  return (
    <section className="section">
      <div className="sec-head">
        <div className="sec-num coral">2</div>
        <h2>¿Qué <i>cosas</i> existen en tu sistema?</h2>
        <div className="hint">piensa en sustantivos</div>
      </div>
      <p style={{margin:"0 0 14px", color:"var(--ink-soft)", lineHeight:1.5}}>
        Antes de pensar en tablas, lista las <b>cosas reales</b> que vas a guardar.
        Cada cosa repetible (jugadores, canales, partidas…) se va a convertir en una tabla.
      </p>

      <div className="bubbles">
        {entities.map((e, i) => (
          <span key={e} className="bubble">
            <span className="dot">{i + 1}</span>
            {e}
            <button aria-label={`Quitar ${e}`} onClick={() => remove(e)}>×</button>
          </span>
        ))}
        <span className="bubble add">
          <span className="dot" style={{background:"var(--coral)"}}>+</span>
          <input
            placeholder="agregar otra…"
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter"){ add(draft); setDraft(""); }
            }}
            onBlur={() => { if (draft.trim()){ add(draft); setDraft(""); } }}
          />
        </span>
      </div>

      {unusedSuggestions.length > 0 && (
        <div className="suggest no-print">
          💡 Sugerencias:
          {unusedSuggestions.map(s => (
            <button key={s} onClick={() => add(s)}>+ {s}</button>
          ))}
        </div>
      )}
    </section>
  );
}

function TablesSection({ state, setState }){
  const addTable = () => {
    const color = COLORS[state.tables.length % COLORS.length];
    setState(s => ({ ...s, tables: [...s.tables, {
      id: t1(), name: `tabla_${s.tables.length + 1}`, color, emoji: "📒",
      cols: [ col("id", "INT", true) ],
    }]}));
  };
  const removeTable = (id) => setState(s => ({ ...s, tables: s.tables.filter(t => t.id !== id) }));
  const updateTable = (id, patch) => setState(s => ({
    ...s, tables: s.tables.map(t => t.id === id ? { ...t, ...patch } : t)
  }));

  return (
    <section className="section">
      <div className="sec-head">
        <div className="sec-num mint">3</div>
        <h2>Dibuja tus tablas</h2>
        <div className="hint">columnas y tipos</div>
      </div>
      <p style={{margin:"0 0 16px", color:"var(--ink-soft)", lineHeight:1.5}}>
        Una tabla por cada "cosa" del paso anterior. Para cada tabla, decide qué columnas tendrá
        y de qué tipo. Marca la <b>llave primaria 🔑</b> (la columna que hace única cada fila).
      </p>

      <div className="tables-grid">
        {state.tables.map(t => (
          <TableCard
            key={t.id}
            table={t}
            onUpdate={(p) => updateTable(t.id, p)}
            onRemove={() => removeTable(t.id)}
          />
        ))}
        <button className="add-table no-print" onClick={addTable}>
          ＋ Agregar otra tabla
        </button>
      </div>

      <div className="tip">
        <span className="ico">🔑</span>
        <div>
          Toda tabla debería tener una <b>llave primaria</b>. Lo más común: una columna llamada
          <span className="mono"> id</span> de tipo <span className="mono">INT</span> que se autoincrementa.
        </div>
      </div>
    </section>
  );
}

function TableCard({ table, onUpdate, onRemove }){
  const setName = (name) => onUpdate({ name });
  const addCol = () => onUpdate({ cols: [...table.cols, col("nueva_col", "TEXT")] });
  const updateCol = (cid, patch) => onUpdate({
    cols: table.cols.map(c => c.id === cid ? { ...c, ...patch } : c)
  });
  const removeCol = (cid) => onUpdate({ cols: table.cols.filter(c => c.id !== cid) });
  const togglePk = (cid) => onUpdate({
    cols: table.cols.map(c => c.id === cid ? { ...c, pk: !c.pk } : c)
  });
  const cycleColor = () => {
    const i = COLORS.indexOf(table.color);
    onUpdate({ color: COLORS[(i + 1) % COLORS.length] });
  };

  return (
    <div className={`table-card ${table.color}`}>
      <div className="head">
        <button className="ico no-print" onClick={cycleColor} title="Cambiar color">{table.emoji || "📒"}</button>
        <input
          className="rename"
          value={table.name}
          onChange={e => setName(e.target.value)}
          aria-label="Nombre de tabla"
        />
        <button className="no-print" onClick={onRemove}
          style={{background:"transparent", border:"none", cursor:"pointer", fontSize:18, color:"var(--ink)"}}
          title="Eliminar tabla">×</button>
      </div>
      <div className="body">
        <div className="col-row head-row">
          <span>🔑</span>
          <span>columna</span>
          <span>tipo</span>
          <span></span>
        </div>
        {table.cols.map(c => (
          <div key={c.id} className="col-row">
            <button
              className={`pk-toggle ${c.pk ? "on" : ""}`}
              onClick={() => togglePk(c.id)}
              title="Marcar como llave primaria"
            >{c.pk ? "🔑" : ""}</button>
            <input
              value={c.name}
              onChange={e => updateCol(c.id, { name: e.target.value })}
              placeholder="nombre_columna"
            />
            <select
              value={c.type}
              onChange={e => updateCol(c.id, { type: e.target.value })}
            >
              {TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
            <button className="del no-print" onClick={() => removeCol(c.id)} title="Quitar columna">×</button>
          </div>
        ))}
        <button className="col-add no-print" onClick={addCol}>+ columna</button>
      </div>
    </div>
  );
}

function RelationsSection({ state, setState }){
  const tables = state.tables;
  const cols = (tname) => (tables.find(t => t.name === tname)?.cols || []).map(c => c.name);

  const addRel = () => {
    if (tables.length < 2) { alert("Necesitas al menos 2 tablas para crear una relación."); return; }
    setState(s => ({ ...s, relations: [...s.relations, {
      id: t1(),
      fromTable: tables[0].name,
      fromCol: tables[0].cols[0]?.name || "",
      toTable: tables[1].name,
      toCol: tables[1].cols.find(c => c.pk)?.name || tables[1].cols[0]?.name || "",
    }]}));
  };
  const updateRel = (id, patch) => setState(s => ({
    ...s, relations: s.relations.map(r => r.id === id ? { ...r, ...patch } : r)
  }));
  const removeRel = (id) => setState(s => ({ ...s, relations: s.relations.filter(r => r.id !== id) }));

  return (
    <section className="section">
      <div className="sec-head">
        <div className="sec-num lav">4</div>
        <h2>Conecta las tablas (llaves foráneas)</h2>
        <div className="hint">une las piezas 🧩</div>
      </div>
      <p style={{margin:"0 0 14px", color:"var(--ink-soft)", lineHeight:1.5}}>
        Si una tabla menciona algo que vive en otra tabla, lo conectamos guardando su <b>id</b>.
        Por ejemplo: un <span className="mono">mensaje</span> guarda el{" "}
        <span className="mono">autor_id</span> que apunta a <span className="mono">usuarios.id</span>.
      </p>

      <div className="rel-list">
        {state.relations.length === 0 && (
          <div style={{color:"var(--ink-soft)", fontStyle:"italic", padding:"8px 0"}}>
            Sin relaciones todavía. Agrega una para conectar dos tablas.
          </div>
        )}
        {state.relations.map(r => (
          <div key={r.id} className="rel-row">
            <div>
              <select value={r.fromTable} onChange={e => updateRel(r.id, { fromTable: e.target.value, fromCol: cols(e.target.value)[0] || "" })}>
                {tables.map(t => <option key={t.id}>{t.name}</option>)}
              </select>
              {" . "}
              <select value={r.fromCol} onChange={e => updateRel(r.id, { fromCol: e.target.value })}>
                {cols(r.fromTable).map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="arr">→</div>
            <div>
              <select value={r.toTable} onChange={e => updateRel(r.id, { toTable: e.target.value, toCol: cols(e.target.value)[0] || "" })}>
                {tables.map(t => <option key={t.id}>{t.name}</option>)}
              </select>
              {" . "}
              <select value={r.toCol} onChange={e => updateRel(r.id, { toCol: e.target.value })}>
                {cols(r.toTable).map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <button className="del no-print" onClick={() => removeRel(r.id)}
              style={{background:"transparent", border:"none", cursor:"pointer", fontSize:18, color:"var(--coral-deep)"}}>×</button>
          </div>
        ))}
        <button className="btn add-rel no-print" onClick={addRel}>+ Agregar relación</button>
      </div>

      <div className="tip">
        <span className="ico">🔗</span>
        <div>
          Regla útil: el lado <b>izquierdo</b> es la llave foránea (vive en una tabla), apunta al lado <b>derecho</b>,
          que casi siempre es el <b>id</b> de la otra tabla.
        </div>
      </div>
    </section>
  );
}

function QuestionsSection({ theme, state, setState }){
  const updateQ = (id, patch) => setState(s => ({
    ...s, questions: s.questions.map(q => q.id === id ? { ...q, ...patch } : q)
  }));
  const addQ = () => setState(s => ({ ...s, questions: [...s.questions, { id: t1(), q: "", sql: "" }] }));
  const removeQ = (id) => setState(s => ({ ...s, questions: s.questions.filter(q => q.id !== id) }));

  return (
    <section className="section">
      <div className="sec-head">
        <div className="sec-num sky">5</div>
        <h2>¿Qué preguntas quieres responder?</h2>
        <div className="hint">… ahora en SQL</div>
      </div>
      <p style={{margin:"0 0 16px", color:"var(--ink-soft)", lineHeight:1.5}}>
        Escribe en lenguaje normal qué quieres saber, y luego intenta escribir la consulta SQL
        que la respondería. ¡No importa si te equivocas! Lo importante es practicar.
      </p>

      <div className="sql-grid">
        {state.questions.map((q, i) => (
          <div key={q.id} className="sql-slot">
            <div className="q">
              <span className="q-num">{i + 1}</span>
              <input
                placeholder="Pregunta en lenguaje normal…"
                value={q.q}
                onChange={e => updateQ(q.id, { q: e.target.value })}
              />
              <button className="no-print" onClick={() => removeQ(q.id)}
                style={{background:"transparent", border:"none", cursor:"pointer", color:"var(--coral-deep)", fontSize:18}}>×</button>
            </div>
            <textarea
              placeholder={"SELECT … FROM …\nWHERE …"}
              value={q.sql}
              onChange={e => updateQ(q.id, { sql: e.target.value })}
              spellCheck={false}
            />
          </div>
        ))}
      </div>

      <button className="btn add-rel no-print" onClick={addQ} style={{marginTop:14}}>+ Agregar pregunta</button>
    </section>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Taller />);
