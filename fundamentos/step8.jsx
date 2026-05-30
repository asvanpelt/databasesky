// Fund · Step 8 — Supabase al rescate
function FundStep8(){
  return (
    <>
      <h1 className="step-title">El atajo: <span style={{color:"var(--mint-deep)"}}>Supabase</span> te regala el backend.</h1>
      <p className="step-lede">
        Programar backend desde cero (servidor, autenticación, base, hosting) toma semanas. <b>Supabase</b>{" "}
        te da todo eso listo, gratis para empezar, y por debajo usa <b>PostgreSQL</b> — la base de datos
        SQL que aprendiste. Te enfocas en tu app, ellos se encargan de lo aburrido.
      </p>

      <div className="row" style={{gap: 18, alignItems:"flex-start", marginBottom: 18}}>
        <div style={{flex:"1 1 360px"}}>
          <div style={{
            background:"#1f1f33", color:"#f6f4ed",
            border:"3px solid var(--line)", borderRadius:"var(--r-md)",
            padding: 22, boxShadow:"var(--shadow-lg)",
            backgroundImage: "radial-gradient(circle at 20% 30%, rgba(127,224,179,.15) 0 80px, transparent 81px), radial-gradient(circle at 80% 70%, rgba(124,196,255,.18) 0 60px, transparent 61px)",
          }}>
            <div style={{display:"flex", alignItems:"center", gap: 12, marginBottom: 14}}>
              <div style={{
                width: 44, height: 44, borderRadius: 12, background:"#3ecf8e",
                border:"3px solid #0f0f1f", display:"grid", placeItems:"center",
                fontSize: 22
              }}>⚡</div>
              <div>
                <div style={{fontSize: 24, fontWeight: 700}}>Supabase</div>
                <div style={{fontSize: 12, color: "#a0a0c0"}}>The open-source Firebase alternative</div>
              </div>
            </div>

            <div style={{display:"grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontSize: 13}}>
              <Feature emoji="💾" lab="Base PostgreSQL" desc="SQL completo. Lo que ya sabes." />
              <Feature emoji="🔐" lab="Auth" desc="Email, Google, GitHub, etc." />
              <Feature emoji="📦" lab="Storage" desc="Archivos, imágenes." />
              <Feature emoji="🛜" lab="Realtime" desc="Updates en vivo." />
              <Feature emoji="🔧" lab="Edge Functions" desc="Tu código backend." />
              <Feature emoji="🛡️" lab="Row Level Security" desc="Permisos por fila." />
            </div>
          </div>
        </div>

        <div style={{flex:"1 1 320px"}}>
          <div style={{fontWeight: 700, fontSize: 14, marginBottom: 8}}>Cómo se ve usarlo (en JavaScript)</div>
          <div className="code-lined">
            <div className="header">
              <div className="dots"><span></span><span></span><span></span></div>
              <span className="mono">App.js</span>
            </div>
            <pre><SqlHighlight code={`// 1. Crear cliente Supabase
import { createClient } from '@supabase/supabase-js';
const sb = createClient(URL, KEY);

// 2. Pedir alumnos de 3ro A (¡como SELECT!)
const { data, error } = await sb
  .from('alumnos')
  .select('nombre, edad')
  .eq('curso', '3ro A');

// 3. Mostrarlos en pantalla
data.forEach(a => console.log(a.nombre));`} /></pre>
          </div>
          <div className="muted" style={{fontSize: 12, marginTop: 8, textAlign: "center"}}>
            ¡Eso es todo! Sin servidor propio. Sin instalar nada.
          </div>
        </div>
      </div>

      <div className="row" style={{gap: 18, marginTop: 8}}>
        <div className="callout" style={{flex:"1 1 280px", background:"#e0f7ec", borderColor:"var(--mint-deep)"}}>
          <span className="ico" style={{background:"var(--mint)"}}>✓</span>
          <div>
            <b>Para qué es ideal:</b> apps nuevas, MVPs, proyectos personales, startups. Pasas de
            "tengo una idea" a "está en producción" en <b>días</b>, no meses.
          </div>
        </div>
        <div className="callout" style={{flex:"1 1 280px", background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
          <span className="ico">💸</span>
          <div>
            <b>Precio:</b> generoso plan gratis (suficiente para aprender y validar). Pagas solo cuando creces.
            Y como es open-source, puedes auto-alojarlo si quieres tener todo bajo control.
          </div>
        </div>
        <div className="callout" style={{flex:"1 1 280px"}}>
          <span className="ico" style={{background:"var(--lav)"}}>⚖️</span>
          <div>
            <b>Alternativas:</b> Firebase (Google), AWS Amplify, Appwrite, PocketBase. Supabase es el más
            popular hoy porque usa PostgreSQL "de verdad" — todo tu SQL funciona igual.
          </div>
        </div>
      </div>

      <div className="callout" style={{marginTop: 22, background:"#ede2ff", borderColor:"var(--lav-deep)"}}>
        <span className="ico" style={{background:"var(--lav)"}}>🎓</span>
        <div>
          <b>Lo que acabas de aprender:</b><br/>
          1) <b>Lenguajes</b> son idiomas para escribir <b>programas</b>, que empaquetados son <b>apps</b>.<br/>
          2) Las apps pueden vivir en <b>escritorio</b>, <b>web</b>, <b>móvil</b> o <b>servidores</b>.<br/>
          3) Hay <b>muchos lenguajes y frameworks</b>; JavaScript y Python cubren la mayoría de casos.<br/>
          4) <b>SQLite</b> es excelente para apps locales pero <b>no se distribuye</b>; para apps web/móviles
          necesitas una BD centralizada en un <b>servidor</b>.<br/>
          5) <b>Frontend</b> habla con <b>backend</b> que habla con la <b>base de datos</b>.<br/>
          6) <b>Supabase</b> te da el backend completo sin tener que construirlo. Sigue siendo SQL por dentro.
        </div>
      </div>

      <div style={{textAlign:"center", marginTop: 22}}>
        <a href="algoritmia.html" className="btn primary"
          style={{textDecoration:"none", padding:"14px 28px", fontSize:16}}>
          Continuar al Curso 06 → Fundamentos de algoritmia
        </a>
      </div>
    </>
  );
}
window.FundStep8 = FundStep8;

function Feature({ emoji, lab, desc }){
  return (
    <div style={{
      background:"rgba(255,255,255,.06)",
      border:"1px solid rgba(255,255,255,.15)",
      borderRadius: 8,
      padding: 10,
    }}>
      <div style={{fontSize: 18, marginBottom: 2}}>{emoji}</div>
      <div style={{fontWeight: 700, fontSize: 13}}>{lab}</div>
      <div style={{fontSize: 11, color: "#a0a0c0", marginTop: 2}}>{desc}</div>
    </div>
  );
}
