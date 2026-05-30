// Cnx · Step 6 — Python + Supabase
function CnxStep6(){
  return (
    <>
      <h1 className="step-title">Python + <span style={{color:"var(--lav-deep)"}}>Supabase</span></h1>
      <p className="step-lede">
        Misma idea, sintaxis Python. Útil cuando tu backend está en FastAPI o Django, o tu script de
        análisis de datos necesita leer de la BD compartida.
      </p>

      <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
        <div style={{flex:"1 1 360px"}}>
          <div style={{fontWeight: 700, fontSize: 14, marginBottom: 8}}>Setup</div>
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">bash</span></div>
            <pre><SqlHighlight code={`pip install supabase`} /></pre>
          </div>

          <div style={{fontWeight: 700, fontSize: 14, marginTop: 18, marginBottom: 8}}>Conexión</div>
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">cliente.py</span></div>
            <pre><SqlHighlight code={`from supabase import create_client

url = "https://xxx.supabase.co"
key = "eyJhbG..."  # anon key

supabase = create_client(url, key)`} /></pre>
          </div>
        </div>

        <div style={{flex:"1 1 360px"}}>
          <div style={{fontWeight: 700, fontSize: 14, marginBottom: 8}}>SELECT con filtros</div>
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">leer.py</span></div>
            <pre><SqlHighlight code={`res = (
    supabase.table("suscriptores")
    .select("id, nombre, email")
    .eq("tipo", "alumno")
    .eq("colegio_id", 1)
    .order("nombre")
    .limit(10)
    .execute()
)

for a in res.data:
    print(a["nombre"])`} /></pre>
          </div>
        </div>
      </div>

      <div className="row" style={{marginTop: 22, gap: 18}}>
        <div style={{flex:"1 1 360px"}}>
          <div style={{fontWeight: 700, fontSize: 14, marginBottom: 8}}>INSERT/UPDATE/DELETE</div>
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">escribir.py</span></div>
            <pre><SqlHighlight code={`# INSERT
nuevo = (
    supabase.table("suscriptores")
    .insert({"colegio_id": 1, "nombre": "Pablo", "tipo": "alumno"})
    .execute()
).data[0]

# UPDATE
supabase.table("suscriptores") \\
    .update({"email": "pablo@gmail.com"}) \\
    .eq("id", nuevo["id"]) \\
    .execute()

# DELETE
supabase.table("suscriptores") \\
    .delete() \\
    .eq("id", nuevo["id"]) \\
    .execute()`} /></pre>
          </div>
        </div>

        <div style={{flex:"1 1 360px"}}>
          <div style={{fontWeight: 700, fontSize: 14, marginBottom: 8}}>JOIN automático</div>
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">joins.py</span></div>
            <pre><SqlHighlight code={`res = (
    supabase.table("calificaciones")
    .select("nota, evaluacion, materias(nombre), suscriptores(nombre)")
    .eq("alumno_id", 1)
    .execute()
)

for c in res.data:
    print(c["materias"]["nombre"],
          c["evaluacion"],
          c["nota"])`} /></pre>
          </div>
          <div className="callout" style={{marginTop: 14}}>
            <span className="ico" style={{background:"var(--lav)"}}>🐍</span>
            <div>
              <b>Misma idea que en JS</b>, solo cambia la sintaxis. Aprender Supabase en uno, te abre los demás.
            </div>
          </div>
        </div>
      </div>

      <div className="callout" style={{marginTop: 22, background:"#ede2ff", borderColor:"var(--lav-deep)"}}>
        <span className="ico" style={{background:"var(--lav)"}}>📊</span>
        <div>
          <b>Caso típico:</b> tu app móvil habla con Supabase directamente desde JavaScript. Aparte,
          un script Python corre cada noche para generar reportes (promedios mensuales, alumnos en riesgo, etc.)
          y manda emails. Los dos usan la misma BD.
        </div>
      </div>
    </>
  );
}
window.CnxStep6 = CnxStep6;
