// Cnx · Step 7 — Errores comunes
function CnxStep7(){
  const [active, setActive] = React.useState(0);

  const TRAPS = [
    {
      title: "SQL Injection",
      ico: "💉", color: "var(--coral)",
      bad: `// peligroso! concatenar strings
const sql = "SELECT * FROM users WHERE email = '" + email + "'";`,
      good: `// seguro: parámetros (?)
db.prepare("SELECT * FROM users WHERE email = ?").get(email);`,
      tip: "Nunca, jamás, en ninguna situación concatenes input del usuario en SQL. Usa siempre placeholders. Esta es la regla #1 de seguridad.",
    },
    {
      title: "No cerrar la conexión",
      ico: "🔌", color: "var(--sun)",
      bad: `// abre conexión por cada función → fuga de recursos
function getAlumnos() {
  const db = new Database('x.sqlite');
  return db.prepare('...').all();
  // ¡falta db.close()!
}`,
      good: `// usar try/finally o un pool/cliente único reutilizable
const db = new Database('x.sqlite'); // una sola vez al iniciar
process.on('exit', () => db.close());`,
      tip: "Con SQLite local crea una sola conexión y reúsala. Con Supabase, el cliente maneja eso por ti.",
    },
    {
      title: "Olvidar el commit",
      ico: "💾", color: "var(--mint)",
      bad: `# Python sqlite3: cambios se pierden sin commit
cur.execute("UPDATE x SET y=1")
conn.close()  # ← se descartó el UPDATE 😱`,
      good: `with sqlite3.connect("x.sqlite") as conn:
    cur = conn.cursor()
    cur.execute("UPDATE x SET y=1")
    # el "with" hace commit y close automáticos`,
      tip: "En Python sqlite3 los cambios son transacciones implícitas. Sin commit, se pierden. El 'with' lo hace por ti.",
    },
    {
      title: "Ignorar errores",
      ico: "🙈", color: "var(--lav)",
      bad: `const { data } = await supabase.from('x').select();
// ignoraste 'error' — si falla, data es null y todo explota más adelante`,
      good: `const { data, error } = await supabase.from('x').select();
if (error) {
  console.error('Falló:', error.message);
  return;
}
// ahora data es seguro de usar`,
      tip: "Siempre revisa errores. La red falla, los permisos cambian, las tablas se renombran. Falla rápido y con un buen mensaje.",
    },
    {
      title: "N+1 queries",
      ico: "🔄", color: "var(--sky)",
      bad: `// 1 query para alumnos + N queries para cada materia = LENTO
const alumnos = db.prepare("SELECT * FROM alumnos").all();
for (const a of alumnos) {
  const materias = db.prepare("SELECT * FROM materias WHERE id=?").all(a.id);
}`,
      good: `// una sola query con JOIN
const data = db.prepare(\`
  SELECT a.*, m.nombre AS materia
  FROM alumnos a
  JOIN materias m ON m.alumno_id = a.id
\`).all();`,
      tip: "Si haces 100 queries por una pantalla, son 100 viajes a la BD. Aprende JOIN (Curso 04) y usa Supabase select anidado.",
    },
    {
      title: "Tipos inesperados",
      ico: "🔤", color: "var(--rose)",
      bad: `// SQLite no tipa estricto. Puedes guardar string en columna INTEGER
db.run("INSERT INTO edades (valor) VALUES ('cinco')");`,
      good: `// usa CHECK + valida del lado del programa
CREATE TABLE edades (
  valor INTEGER CHECK (typeof(valor) = 'integer')
);
// + valida con TypeScript o Pydantic en tu código`,
      tip: "Defensa en profundidad: constraints en la BD + validación en código. Nunca confíes solo en uno.",
    },
  ];

  const t = TRAPS[active];

  return (
    <>
      <h1 className="step-title">Trampas <span style={{color:"var(--coral-deep)"}}>típicas</span> y cómo evitarlas.</h1>
      <p className="step-lede">
        Conectar código y base de datos parece sencillo — y casi siempre lo es. Pero estos 6 errores aparecen
        una y otra vez en proyectos reales. Si los conoces, te ahorras debugear muchísimas horas.
      </p>

      <div className="row" style={{gap: 8, marginBottom: 18, flexWrap:"wrap"}}>
        {TRAPS.map((tr, i) => (
          <button key={i} className="btn"
            onClick={() => setActive(i)}
            style={{
              background: active === i ? tr.color : "white",
              padding:"8px 14px", fontSize:13,
              flex:"1 1 150px", textAlign:"left",
            }}
          >{tr.ico} {tr.title}</button>
        ))}
      </div>

      <div className="reveal" key={active}>
        <div className="cnst-row">
          <div className="cnst-card bad">
            <div className="lab">✗ Trampa</div>
            <div className="code-lined" style={{boxShadow:"none"}}>
              <pre style={{padding: 10}}><SqlHighlight code={t.bad} /></pre>
            </div>
          </div>
          <div className="cnst-card good">
            <div className="lab">✓ Forma correcta</div>
            <div className="code-lined" style={{boxShadow:"none"}}>
              <pre style={{padding: 10}}><SqlHighlight code={t.good} /></pre>
            </div>
          </div>
        </div>

        <div className="callout" style={{marginTop: 14}}>
          <span className="ico" style={{background: t.color}}>{t.ico}</span>
          <div><b>{t.title}:</b> {t.tip}</div>
        </div>
      </div>
    </>
  );
}
window.CnxStep7 = CnxStep7;
