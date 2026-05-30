// Cnx · Step 4 — JSON
function CnxStep4(){
  const exampleJSON = `{
  "id": 1,
  "nombre": "Lucía Pérez",
  "edad": 9,
  "tipo": "alumno",
  "activo": true,
  "email": null,
  "materias": ["Matemática", "Lengua", "Ciencias"],
  "tutor": {
    "nombre": "Carmen Pérez",
    "telefono": "70022001"
  }
}`;

  return (
    <>
      <h1 className="step-title">JSON: el <span style={{color:"var(--lav-deep)"}}>idioma</span> que viaja entre app y servidor.</h1>
      <p className="step-lede">
        <b>JSON</b> (JavaScript Object Notation) es el formato estándar para representar datos en internet.
        Cuando tu app móvil le pide al servidor "tráeme un alumno", lo que recibe es JSON. Cuando lees una fila
        desde el código, en JS y Python se transforma a un objeto/diccionario que se parece muchísimo a JSON.
      </p>

      <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
        <div style={{flex:"1 1 360px"}}>
          <div style={{fontWeight: 700, fontSize: 14, marginBottom: 8}}>Un alumno como JSON</div>
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">alumno.json</span></div>
            <pre><JsonHighlight code={exampleJSON} /></pre>
          </div>
        </div>
        <div style={{flex:"1 1 320px"}}>
          <div className="callout">
            <span className="ico" style={{background:"var(--lav)"}}>🧩</span>
            <div>
              <b>Tipos en JSON:</b> texto (entre comillas), número, booleano (true/false), null, lista (entre <span className="mono">[ ]</span>) y objeto (entre <span className="mono">{`{ }`}</span>). Pueden anidarse.
            </div>
          </div>
          <div className="callout" style={{marginTop:14}}>
            <span className="ico" style={{background:"var(--mint)"}}>🔄</span>
            <div>
              <b>Convertirlo:</b><br/>
              JS: <span className="mono">JSON.parse(str)</span> ↔ <span className="mono">JSON.stringify(obj)</span><br/>
              Python: <span className="mono">json.loads(str)</span> ↔ <span className="mono">json.dumps(obj)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="row" style={{marginTop: 22, gap: 18}}>
        <div style={{flex:"1 1 320px"}}>
          <div style={{fontWeight: 700, fontSize: 14, marginBottom: 8}}>JavaScript: fila → JSON automático</div>
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">api.js</span></div>
            <pre><SqlHighlight code={`const rows = db.prepare(
  "SELECT id, nombre FROM alumnos"
).all();

// rows ya es un array de objetos, casi JSON puro:
// [{ id: 1, nombre: "Lucía" }, { id: 2, ... }]

// para devolverlo por una API HTTP:
res.json(rows);`} /></pre>
          </div>
        </div>
        <div style={{flex:"1 1 320px"}}>
          <div style={{fontWeight: 700, fontSize: 14, marginBottom: 8}}>Python: fila → dict → JSON</div>
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">api.py</span></div>
            <pre><SqlHighlight code={`import json
cur.execute("SELECT id, nombre FROM alumnos")
rows = [dict(r) for r in cur.fetchall()]

# rows es ahora:
# [{"id": 1, "nombre": "Lucía"}, ...]

# convertir a string JSON:
print(json.dumps(rows, indent=2))`} /></pre>
          </div>
        </div>
      </div>

      <div className="callout" style={{marginTop: 22, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
        <span className="ico">🌐</span>
        <div>
          <b>JSON es el idioma de las APIs.</b> Cuando ves <span className="mono">"Content-Type: application/json"</span> en una respuesta HTTP, significa que el servidor te está mandando una estructura como esa.
          Tu app la convierte a objeto y la usa.
        </div>
      </div>
    </>
  );
}
window.CnxStep4 = CnxStep4;

function JsonHighlight({ code }){
  const lines = code.split("\n");
  return lines.map((ln, li) => {
    // tokenize: keys ("..."), strings, numbers, booleans, null, brackets, colons
    const out = [];
    const re = /("(?:\\"|[^"])*")(\s*:)?|(\b\d+(?:\.\d+)?\b)|(\btrue\b|\bfalse\b)|(\bnull\b)/g;
    let m, last = 0;
    while ((m = re.exec(ln)) !== null){
      if (m.index > last) out.push(ln.slice(last, m.index));
      const [_, str, colon, num, bool, nul] = m;
      if (str){
        out.push(
          <span key={li+"-s"+last} className={colon ? "cn" : "str"}>{str}</span>
        );
        if (colon) out.push(colon);
      } else if (num) out.push(<span key={li+"-n"+last} className="num">{num}</span>);
      else if (bool) out.push(<span key={li+"-b"+last} className="kw">{bool}</span>);
      else if (nul) out.push(<span key={li+"-nl"+last} className="kw">{nul}</span>);
      last = m.index + m[0].length;
    }
    if (last < ln.length) out.push(ln.slice(last));
    return <div key={li}>{out}{"\n"}</div>;
  });
}
