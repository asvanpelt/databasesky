// Modelo · Step 6 — Constraints (NOT NULL, UNIQUE, CHECK)
function ModeloStep6(){
  const [c, setC] = React.useState("notnull");

  return (
    <>
      <h1 className="step-title">Pon <span style={{color:"var(--coral-deep)"}}>reglas</span> para que tus datos no se ensucien.</h1>
      <p className="step-lede">
        Las <b>constraints</b> (restricciones) son guardianes que viven en la tabla. Si alguien intenta meter
        datos malos, la base de datos los rechaza al instante. Esto previene 99% de los bugs de datos.
      </p>

      <div className="row" style={{gap: 8, marginBottom: 18, flexWrap: "wrap"}}>
        {[
          ["notnull", "NOT NULL",   "var(--mint)"],
          ["unique",  "UNIQUE",     "var(--sky)"],
          ["check",   "CHECK",      "var(--lav)"],
          ["default", "DEFAULT",    "var(--sun)"],
          ["fk",      "FOREIGN KEY","var(--coral)"],
        ].map(([k, l, col]) => (
          <button key={k} className="btn"
            onClick={() => setC(k)}
            style={{
              background: c === k ? col : "white",
              padding:"8px 14px", fontSize:14
            }}
          >{l}</button>
        ))}
      </div>

      {c === "notnull" && (
        <div className="reveal">
          <div className="cnst-row">
            <div className="cnst-card bad">
              <div className="lab">✗ Sin NOT NULL</div>
              <div className="code-lined" style={{boxShadow: "none"}}>
                <pre style={{padding: 10}}>
                  <SqlHighlight code={`CREATE TABLE alumnos (
  id     INTEGER PRIMARY KEY,
  nombre TEXT          -- ¡se puede dejar vacío!
);

INSERT INTO alumnos (nombre) VALUES (NULL);  -- pasa sin problemas`} />
                </pre>
              </div>
              <div style={{fontSize:13, marginTop:8}}>La app explota cuando trata de mostrar el nombre de ese alumno. 💥</div>
            </div>
            <div className="cnst-card good">
              <div className="lab">✓ Con NOT NULL</div>
              <div className="code-lined" style={{boxShadow: "none"}}>
                <pre style={{padding: 10}}>
                  <SqlHighlight code={`CREATE TABLE alumnos (
  id     INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL  -- obligatorio
);

INSERT INTO alumnos (nombre) VALUES (NULL);
-- Error: NOT NULL constraint failed`} />
                </pre>
              </div>
              <div style={{fontSize:13, marginTop:8}}>La BD rechaza la inserción y nos avisa. Datos limpios siempre. ✓</div>
            </div>
          </div>
          <div className="callout" style={{marginTop: 14}}>
            <span className="ico" style={{background:"var(--mint)"}}>📌</span>
            <div><b>Úsalo en:</b> nombre, email, fecha — todo lo que <i>siempre</i> debe estar.</div>
          </div>
        </div>
      )}

      {c === "unique" && (
        <div className="reveal">
          <div className="cnst-row">
            <div className="cnst-card bad">
              <div className="lab">✗ Sin UNIQUE</div>
              <div className="code-lined" style={{boxShadow:"none"}}>
                <pre style={{padding:10}}>
                  <SqlHighlight code={`CREATE TABLE usuarios (
  id    INTEGER PRIMARY KEY,
  email TEXT NOT NULL  -- se puede repetir
);

INSERT INTO usuarios (email) VALUES ('ana@x.com');
INSERT INTO usuarios (email) VALUES ('ana@x.com');  -- ¡otro Ana!`} />
                </pre>
              </div>
              <div style={{fontSize:13, marginTop:8}}>Ahora hay dos cuentas con el mismo email. ¿A cuál mandamos la notificación? 😵</div>
            </div>
            <div className="cnst-card good">
              <div className="lab">✓ Con UNIQUE</div>
              <div className="code-lined" style={{boxShadow:"none"}}>
                <pre style={{padding:10}}>
                  <SqlHighlight code={`CREATE TABLE usuarios (
  id    INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE
);

INSERT INTO usuarios (email) VALUES ('ana@x.com');
INSERT INTO usuarios (email) VALUES ('ana@x.com');
-- Error: UNIQUE constraint failed`} />
                </pre>
              </div>
              <div style={{fontSize:13, marginTop:8}}>Solo puede haber una cuenta por email. ✓</div>
            </div>
          </div>
          <div className="callout" style={{marginTop: 14}}>
            <span className="ico" style={{background:"var(--sky)"}}>📌</span>
            <div><b>Úsalo en:</b> email, username, código de alumno, DNI — cualquier cosa que identifica a uno.</div>
          </div>
        </div>
      )}

      {c === "check" && (
        <div className="reveal">
          <div className="cnst-row">
            <div className="cnst-card bad">
              <div className="lab">✗ Sin CHECK</div>
              <div className="code-lined" style={{boxShadow:"none"}}>
                <pre style={{padding:10}}>
                  <SqlHighlight code={`CREATE TABLE calificaciones (
  id   INTEGER PRIMARY KEY,
  nota REAL
);

INSERT INTO calificaciones (nota) VALUES (115);
INSERT INTO calificaciones (nota) VALUES (-3);
-- ambas pasan, pero no tienen sentido`} />
                </pre>
              </div>
              <div style={{fontSize:13, marginTop:8}}>Notas absurdas se cuelan a tu base. 😬</div>
            </div>
            <div className="cnst-card good">
              <div className="lab">✓ Con CHECK</div>
              <div className="code-lined" style={{boxShadow:"none"}}>
                <pre style={{padding:10}}>
                  <SqlHighlight code={`CREATE TABLE calificaciones (
  id   INTEGER PRIMARY KEY,
  nota REAL CHECK (nota >= 0 AND nota <= 10)
);

INSERT INTO calificaciones (nota) VALUES (115);
-- Error: CHECK constraint failed
INSERT INTO calificaciones (nota) VALUES (8.5);  -- ✓`} />
                </pre>
              </div>
              <div style={{fontSize:13, marginTop:8}}>Solo notas en el rango 0–10. ✓</div>
            </div>
          </div>
          <div className="callout" style={{marginTop: 14}}>
            <span className="ico" style={{background:"var(--lav)"}}>📌</span>
            <div><b>Úsalo para:</b> rangos, listas cerradas de valores (<span className="mono">rol IN ('admin','docente')</span>), reglas de negocio.</div>
          </div>
        </div>
      )}

      {c === "default" && (
        <div className="reveal">
          <div className="callout" style={{background:"white"}}>
            <span className="ico" style={{background:"var(--sun)"}}>🪄</span>
            <div>
              <b>DEFAULT</b> rellena el valor por ti si no lo pasas al insertar. Práctico para fechas, estados iniciales o flags.
            </div>
          </div>
          <div className="code-lined" style={{marginTop:14}}>
            <div className="header">
              <div className="dots"><span></span><span></span><span></span></div>
              <span className="mono">defaults.sql</span>
            </div>
            <pre>
              <SqlHighlight code={`CREATE TABLE comunicados (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  autor_id     INTEGER NOT NULL,
  titulo       TEXT    NOT NULL,
  fecha_creado DATE    DEFAULT CURRENT_DATE,
  estado       TEXT    DEFAULT 'borrador'
                       CHECK (estado IN ('borrador','programado','publicado'))
);

INSERT INTO comunicados (autor_id, titulo) VALUES (1, 'Hola');
-- fecha_creado = hoy automáticamente, estado = 'borrador'`} />
            </pre>
          </div>
        </div>
      )}

      {c === "fk" && (
        <div className="reveal">
          <div className="callout" style={{background:"white"}}>
            <span className="ico" style={{background:"var(--coral)"}}>🔗</span>
            <div>
              <b>FOREIGN KEY</b> obliga a que el valor exista en otra tabla. Evita "fantasmas":
              alumnos apuntando a cursos que no existen.
            </div>
          </div>
          <div className="cnst-row" style={{marginTop:14}}>
            <div className="cnst-card bad">
              <div className="lab">✗ Sin FOREIGN KEY</div>
              <div className="code-lined" style={{boxShadow:"none"}}>
                <pre style={{padding:10}}>
                  <SqlHighlight code={`INSERT INTO alumnos (nombre, curso_id)
VALUES ('Lucía', 999);  -- ¡no existe el curso 999!
-- igual lo guarda 😱`} />
                </pre>
              </div>
            </div>
            <div className="cnst-card good">
              <div className="lab">✓ Con FOREIGN KEY</div>
              <div className="code-lined" style={{boxShadow:"none"}}>
                <pre style={{padding:10}}>
                  <SqlHighlight code={`CREATE TABLE alumnos (
  id       INTEGER PRIMARY KEY,
  nombre   TEXT NOT NULL,
  curso_id INTEGER,
  FOREIGN KEY (curso_id) REFERENCES grupos(id)
);

INSERT INTO alumnos (nombre, curso_id) VALUES ('Lucía', 999);
-- Error: FOREIGN KEY constraint failed`} />
                </pre>
              </div>
            </div>
          </div>
          <div className="callout" style={{marginTop:14, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
            <span className="ico">⚠</span>
            <div>
              <b>En SQLite</b>, las FK están desactivadas por defecto. Activa al inicio de tu sesión:
              <div className="mono" style={{marginTop:6, fontSize:13}}>PRAGMA foreign_keys = ON;</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
window.ModeloStep6 = ModeloStep6;
