// Cnx · Step 5 — JavaScript + Supabase
function CnxStep5(){
  const [tab, setTab] = React.useState("setup");

  return (
    <>
      <h1 className="step-title">JavaScript + <span style={{color:"var(--mint-deep)"}}>Supabase</span> (en la nube)</h1>
      <p className="step-lede">
        Mismo programa, pero ahora la base vive en internet y muchos usuarios la comparten.
        Supabase nos da una librería que se parece bastante a SQL — pero con autocompletado y validación gratis.
      </p>

      <div className="row" style={{gap: 8, marginBottom: 18, flexWrap:"wrap"}}>
        {[
          ["setup",  "1. Setup"],
          ["read",   "2. SELECT con filtros"],
          ["write",  "3. INSERT/UPDATE/DELETE"],
          ["join",   "4. JOIN (relaciones)"],
          ["auth",   "5. Autenticación gratis"],
        ].map(([k, l]) => (
          <button key={k} className="btn"
            onClick={() => setTab(k)}
            style={{
              background: tab === k ? "var(--mint)" : "white",
              padding:"8px 14px", fontSize:13
            }}
          >{l}</button>
        ))}
      </div>

      {tab === "setup" && (
        <div className="reveal">
          <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
            <div style={{flex:"1 1 360px"}}>
              <ol style={{lineHeight:1.7, fontSize:14, paddingLeft: 20}}>
                <li>Crear cuenta en <a href="https://supabase.com" target="_blank" rel="noreferrer" style={{color:"var(--coral-deep)", fontWeight: 700}}>supabase.com</a> (gratis)</li>
                <li>Crear un proyecto → te da una URL y una API key</li>
                <li>En el panel, ir a SQL Editor → pegar tu <span className="mono">schema-colegio.sql</span> → ejecutar</li>
                <li>En tu código, instalar la librería:</li>
              </ol>
              <div className="code-lined" style={{marginTop: 8}}>
                <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">bash</span></div>
                <pre><SqlHighlight code={`npm install @supabase/supabase-js`} /></pre>
              </div>
            </div>
            <div style={{flex:"1 1 320px"}}>
              <div className="code-lined">
                <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">supabase.js</span></div>
                <pre><SqlHighlight code={`import { createClient } from '@supabase/supabase-js';

const url = "https://xxx.supabase.co";
const key = "eyJhbG..." // pública, va en el código

const supabase = createClient(url, key);
export default supabase;`} /></pre>
              </div>
              <div className="callout" style={{marginTop:14, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
                <span className="ico">🔑</span>
                <div>
                  La <b>anon key</b> es pública (puede vivir en el código del navegador). La <b>service_role key</b> es secreta y solo debe vivir en backend.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "read" && (
        <div className="reveal">
          <div className="row" style={{gap: 18, alignItems:"flex-start"}}>
            <div style={{flex:"1 1 360px"}}>
              <div className="code-lined">
                <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">leer.js</span></div>
                <pre><SqlHighlight code={`import supabase from './supabase';

// SELECT id, nombre FROM suscriptores
//   WHERE tipo = 'alumno' AND colegio_id = 1
//   ORDER BY nombre LIMIT 10

const { data, error } = await supabase
  .from('suscriptores')
  .select('id, nombre, email')
  .eq('tipo', 'alumno')
  .eq('colegio_id', 1)
  .order('nombre')
  .limit(10);

if (error) console.error(error);
else data.forEach(a => console.log(a.nombre));`} /></pre>
              </div>
            </div>
            <div style={{flex:"1 1 280px"}}>
              <div className="callout">
                <span className="ico" style={{background:"var(--mint)"}}>🔗</span>
                <div>
                  <b>Encadenas métodos</b>: <span className="mono">.from(tabla).select(cols).eq(col,val).order().limit()</span>. Es como construir el SQL pieza por pieza.
                </div>
              </div>
              <div className="callout" style={{marginTop:14}}>
                <span className="ico" style={{background:"var(--sky)"}}>⏳</span>
                <div>
                  <b>await</b>: las llamadas a Supabase son <b>asíncronas</b> (toma tiempo viajar a la nube). Por eso usamos <span className="mono">async/await</span>.
                </div>
              </div>
              <div className="callout" style={{marginTop:14, background:"#ffe1db", borderColor:"var(--coral-deep)"}}>
                <span className="ico" style={{background:"var(--coral)"}}>⚠</span>
                <div>
                  <b>Siempre revisa <span className="mono">error</span></b>. La red falla más que tu disco.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "write" && (
        <div className="reveal">
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">escribir.js</span></div>
            <pre><SqlHighlight code={`// INSERT
const { data: nuevo } = await supabase
  .from('suscriptores')
  .insert({ colegio_id: 1, nombre: 'Pablo', tipo: 'alumno' })
  .select()
  .single();

console.log("Insertado id:", nuevo.id);

// UPDATE
await supabase
  .from('suscriptores')
  .update({ email: 'pablo@gmail.com' })
  .eq('id', nuevo.id);

// DELETE
await supabase
  .from('suscriptores')
  .delete()
  .eq('id', nuevo.id);`} /></pre>
          </div>
          <div className="callout" style={{marginTop: 18}}>
            <span className="ico" style={{background:"var(--lav)"}}>📦</span>
            <div>
              Los datos los pasas como un <b>objeto JS</b> — Supabase los convierte a INSERT por debajo. Mucho más legible que escribir SQL a mano.
            </div>
          </div>
        </div>
      )}

      {tab === "join" && (
        <div className="reveal">
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">joins.js</span></div>
            <pre><SqlHighlight code={`// Notas con materia y alumno (JOIN automático por FK)
const { data } = await supabase
  .from('calificaciones')
  .select(\`
    nota,
    evaluacion,
    materia:materias(nombre),
    alumno:suscriptores(nombre)
  \`)
  .eq('alumno_id', 1);

// data viene así:
// [
//   { nota: 8.5, evaluacion: 'P1',
//     materia: { nombre: 'Matemática' },
//     alumno:  { nombre: 'Lucía' } },
//   ...
// ]`} /></pre>
          </div>
          <div className="callout" style={{marginTop:18, background:"#e0f7ec", borderColor:"var(--mint-deep)"}}>
            <span className="ico" style={{background:"var(--mint)"}}>🧩</span>
            <div>
              <b>Supabase detecta automáticamente las FK</b> que definiste en el Curso 03. Por eso puedes pedir "calificaciones con su materia" sin escribir el JOIN — usa los FOREIGN KEY de tu esquema.
            </div>
          </div>
        </div>
      )}

      {tab === "auth" && (
        <div className="reveal">
          <div className="code-lined">
            <div className="header"><div className="dots"><span></span><span></span><span></span></div><span className="mono">login.js</span></div>
            <pre><SqlHighlight code={`// Registrar usuario
const { data, error } = await supabase.auth.signUp({
  email: 'ana@colegio.edu',
  password: 'super-secreta-123'
});

// Iniciar sesión
const { data: sesion } = await supabase.auth.signInWithPassword({
  email: 'ana@colegio.edu',
  password: 'super-secreta-123'
});

// ¿Quién está logueado?
const { data: { user } } = await supabase.auth.getUser();
console.log("Usuario actual:", user?.email);

// Cerrar sesión
await supabase.auth.signOut();`} /></pre>
          </div>
          <div className="callout" style={{marginTop:18, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
            <span className="ico">🔐</span>
            <div>
              <b>Esto reemplaza semanas de trabajo:</b> hashear contraseñas, envío de emails de verificación, recuperación de contraseña, login con Google/GitHub… todo viene resuelto.
              Tu única tarea es llamar estos métodos.
            </div>
          </div>
        </div>
      )}
    </>
  );
}
window.CnxStep5 = CnxStep5;
