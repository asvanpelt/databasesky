// Modelo · Step 7 — Relaciones N:N (tablas de unión)
function ModeloStep7(){
  return (
    <>
      <h1 className="step-title">Cuando muchos van con <span style={{color:"var(--rose)", color:"var(--coral-deep)"}}>muchos</span>: tablas de unión.</h1>
      <p className="step-lede">
        Un comunicado puede ir a varios grupos. Un grupo recibe muchos comunicados. Eso es una relación
        <b> muchos-a-muchos (N:N)</b>. No se resuelve con una FK directa — necesitamos una <b>tabla de unión</b>
        (en inglés <i>junction table</i>) que sirva de puente.
      </p>

      {/* visual: 2 tables + bridge */}
      <div className="row" style={{alignItems:"center", gap: 0, marginBottom: 18, flexWrap:"wrap"}}>
        <div className="mini-table" style={{flex:"1 1 240px", minWidth: 220}}>
          <div className="cap lav">📢 comunicados</div>
          <table>
            <thead><tr><th>id 🔑</th><th>titulo</th></tr></thead>
            <tbody>
              <tr><td className="pk">1</td><td>Reunión 3ro A</td></tr>
              <tr><td className="pk">2</td><td>Feriado</td></tr>
              <tr><td className="pk">3</td><td>Examen Mate</td></tr>
            </tbody>
          </table>
        </div>

        <div style={{flex: "0 0 auto", padding: "0 18px", textAlign:"center"}}>
          <div style={{fontSize: 28, color:"var(--coral-deep)"}}>↔</div>
          <div style={{fontFamily:"var(--mono)", fontSize: 11}}>N:N</div>
        </div>

        <div className="mini-table" style={{flex:"1 1 240px", minWidth: 220, background:"#ffe1ec"}}>
          <div className="cap rose">🔗 comunicado_destinatarios</div>
          <table>
            <thead><tr><th>comunicado_id</th><th>grupo_id</th></tr></thead>
            <tbody>
              <tr><td className="fk">1</td><td className="fk">1</td></tr>
              <tr><td className="fk">2</td><td className="fk">1</td></tr>
              <tr><td className="fk">2</td><td className="fk">2</td></tr>
              <tr><td className="fk">2</td><td className="fk">3</td></tr>
              <tr><td className="fk">3</td><td className="fk">1</td></tr>
              <tr><td className="fk">3</td><td className="fk">2</td></tr>
            </tbody>
          </table>
        </div>

        <div style={{flex: "0 0 auto", padding: "0 18px", textAlign:"center"}}>
          <div style={{fontSize: 28, color:"var(--coral-deep)"}}>↔</div>
        </div>

        <div className="mini-table" style={{flex:"1 1 220px", minWidth: 200}}>
          <div className="cap mint">🎒 grupos</div>
          <table>
            <thead><tr><th>id 🔑</th><th>nombre</th></tr></thead>
            <tbody>
              <tr><td className="pk">1</td><td>3ro A</td></tr>
              <tr><td className="pk">2</td><td>3ro B</td></tr>
              <tr><td className="pk">3</td><td>4to A</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="callout" style={{background:"#ffe1ec", borderColor:"var(--coral-deep)"}}>
        <span className="ico" style={{background:"var(--rose)"}}>🔍</span>
        <div>
          <b>Lee la tabla del medio:</b> el comunicado #2 ("Feriado") va a los grupos 1, 2 y 3.
          El grupo "3ro A" (id=1) recibe los comunicados 1, 2 y 3. Cada combinación es <b>una fila</b>.
        </div>
      </div>

      <div className="code-lined" style={{marginTop: 18}}>
        <div className="header">
          <div className="dots"><span></span><span></span><span></span></div>
          <span className="mono">junction-tables.sql</span>
        </div>
        <pre>
          <SqlHighlight code={`-- N:N: comunicados ↔ grupos
CREATE TABLE comunicado_destinatarios (
  comunicado_id   INTEGER NOT NULL,
  grupo_id        INTEGER NOT NULL,
  PRIMARY KEY (comunicado_id, grupo_id),                -- llave compuesta
  FOREIGN KEY (comunicado_id) REFERENCES comunicados(id),
  FOREIGN KEY (grupo_id)      REFERENCES grupos(id)
);

-- N:N: suscriptores ↔ grupos
CREATE TABLE suscriptores_grupos (
  suscriptor_id   INTEGER NOT NULL,
  grupo_id        INTEGER NOT NULL,
  PRIMARY KEY (suscriptor_id, grupo_id),
  FOREIGN KEY (suscriptor_id) REFERENCES suscriptores(id),
  FOREIGN KEY (grupo_id)      REFERENCES grupos(id)
);

-- N:N con datos extra: lecturas
CREATE TABLE lecturas_comunicado (
  comunicado_id   INTEGER NOT NULL,
  suscriptor_id   INTEGER NOT NULL,
  leido_en        DATE    NOT NULL,                      -- ← dato extra!
  PRIMARY KEY (comunicado_id, suscriptor_id),
  FOREIGN KEY (comunicado_id) REFERENCES comunicados(id),
  FOREIGN KEY (suscriptor_id) REFERENCES suscriptores(id)
);`} />
        </pre>
      </div>

      <div className="row" style={{marginTop: 18, gap: 18}}>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--lav)"}}>🔑</span>
          <div>
            <b>PRIMARY KEY compuesta</b> (<span className="mono">PRIMARY KEY (a_id, b_id)</span>):
            asegura que cada par único exista solo una vez. No puedes inscribir a Lucía
            dos veces en "3ro A".
          </div>
        </div>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--mint)"}}>➕</span>
          <div>
            <b>Datos extra</b> en la tabla de unión: si te interesa <i>cuándo</i>, <i>por quién</i>,
            <i>con qué nota</i>… esos van como columnas extra (ej: <span className="mono">leido_en</span>).
          </div>
        </div>
      </div>

      <div className="callout" style={{marginTop: 14, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
        <span className="ico">🎯</span>
        <div>
          <b>Regla práctica:</b> si quieres responder "¿qué X tiene cada Y?" <i>y también</i>
          "¿qué Ys tiene cada X?" — es N:N. Necesitas tabla de unión.
        </div>
      </div>
    </>
  );
}
window.ModeloStep7 = ModeloStep7;
