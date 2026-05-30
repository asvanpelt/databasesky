// Fund · Step 7 — Cliente, servidor, frontend, backend
function FundStep7(){
  const [step, setStep] = React.useState(0);
  const steps = [
    { lab: "1. Usuario toca un botón",        from: "user", to: "client" },
    { lab: "2. Frontend hace una petición",   from: "client", to: "backend" },
    { lab: "3. Backend consulta la BD",       from: "backend", to: "db" },
    { lab: "4. BD devuelve los datos",        from: "db", to: "backend" },
    { lab: "5. Backend responde (JSON)",      from: "backend", to: "client" },
    { lab: "6. Frontend muestra al usuario",  from: "client", to: "user" },
  ];

  return (
    <>
      <h1 className="step-title">El abecé: <span style={{color:"var(--lav-deep)"}}>cliente</span> ↔ <span style={{color:"var(--mint-deep)"}}>servidor</span>.</h1>
      <p className="step-lede">
        Toda app web/móvil moderna tiene <b>dos lados</b>: el <b>frontend</b> (lo que ves, vive en tu celular o navegador)
        y el <b>backend</b> (vive en un servidor remoto, guarda los datos). Se comunican por internet con
        peticiones tipo "tráeme X".
      </p>

      {/* ===== Animated diagram ===== */}
      <div style={{
        background: "white", border:"3px solid var(--line)", borderRadius:"var(--r-md)",
        boxShadow:"var(--shadow)", padding: "30px 24px", marginBottom: 18,
        position: "relative",
      }}>
        <div style={{
          display:"grid",
          gridTemplateColumns:"auto 1fr auto 1fr auto 1fr auto",
          gridTemplateRows: "auto",
          alignItems:"center",
          gap:0,
        }}>
          {/* USER */}
          <Actor emoji="👤" label="Usuario" active={steps[step].from === "user" || steps[step].to === "user"} />
          <Arrow active={(steps[step].from === "user" && steps[step].to === "client") || (steps[step].from === "client" && steps[step].to === "user")}
                 dir={steps[step].from === "user" ? "right" : "left"} />
          {/* CLIENT */}
          <Actor emoji="📱" label="Frontend" sub="React, Vue, Swift..."
                 color="var(--sky)"
                 active={steps[step].from === "client" || steps[step].to === "client"} />
          <Arrow active={(steps[step].from === "client" && steps[step].to === "backend") || (steps[step].from === "backend" && steps[step].to === "client")}
                 dir={steps[step].from === "client" ? "right" : "left"}
                 label={steps[step].from === "client" && steps[step].to === "backend" ? "GET /alumnos" :
                        steps[step].from === "backend" && steps[step].to === "client" ? "JSON" : ""} />
          {/* BACKEND */}
          <Actor emoji="🖥️" label="Backend" sub="Node, Django, FastAPI..."
                 color="var(--mint)"
                 active={steps[step].from === "backend" || steps[step].to === "backend"} />
          <Arrow active={(steps[step].from === "backend" && steps[step].to === "db") || (steps[step].from === "db" && steps[step].to === "backend")}
                 dir={steps[step].from === "backend" ? "right" : "left"}
                 label={steps[step].from === "backend" && steps[step].to === "db" ? "SELECT * FROM..." :
                        steps[step].from === "db" && steps[step].to === "backend" ? "filas" : ""} />
          {/* DB */}
          <Actor emoji="💾" label="Base de datos" sub="PostgreSQL, MySQL..."
                 color="var(--coral)"
                 active={steps[step].from === "db" || steps[step].to === "db"} />
        </div>

        <div style={{
          marginTop: 22, padding: "12px 16px",
          background: "var(--sun)", border:"3px solid var(--line)",
          borderRadius: "var(--r-md)",
          fontWeight: 600, fontSize: 15,
          textAlign: "center",
          boxShadow: "2px 2px 0 var(--line)"
        }}>
          {steps[step].lab}
        </div>

        <div style={{display:"flex", gap:8, justifyContent:"center", marginTop: 14}}>
          <button className="btn" onClick={() => setStep(s => Math.max(0, s-1))} disabled={step === 0}
            style={{padding:"6px 12px", fontSize: 13}}>← Anterior</button>
          <button className="btn primary" onClick={() => setStep(s => (s + 1) % steps.length)}
            style={{padding:"6px 14px", fontSize: 13}}>
            {step === steps.length - 1 ? "↺ Reiniciar" : "Siguiente paso →"}
          </button>
        </div>
      </div>

      <div className="row" style={{marginTop: 18, gap: 18}}>
        <div className="callout" style={{flex:"1 1 280px", background:"#dff0ff", borderColor:"var(--sky-deep)"}}>
          <span className="ico" style={{background:"var(--sky)"}}>📱</span>
          <div>
            <b>Frontend (cliente):</b> lo que el usuario toca. Web (HTML/CSS/JS), móvil (Swift/Kotlin) o desktop.
            Su trabajo: mostrar bonito y reaccionar a clicks. <b>NO toca la BD directamente.</b>
          </div>
        </div>
        <div className="callout" style={{flex:"1 1 280px", background:"#e0f7ec", borderColor:"var(--mint-deep)"}}>
          <span className="ico" style={{background:"var(--mint)"}}>🖥️</span>
          <div>
            <b>Backend (servidor):</b> programa que corre en la nube. Recibe peticiones, valida permisos,
            consulta la BD, devuelve datos como <b>JSON</b>. Es el único que habla con la BD.
          </div>
        </div>
        <div className="callout" style={{flex:"1 1 280px", background:"#ffe1db", borderColor:"var(--coral-deep)"}}>
          <span className="ico" style={{background:"var(--coral)"}}>🔒</span>
          <div>
            <b>¿Por qué el frontend no toca la BD?</b> Seguridad: el frontend lo controla el usuario.
            Si pudiera hacer SQL directo, cualquiera borraría todo. El backend filtra y protege.
          </div>
        </div>
      </div>

      <div className="callout" style={{marginTop: 14, background:"#fff5d6", borderColor:"var(--sun-deep)"}}>
        <span className="ico">📡</span>
        <div>
          <b>El idioma del medio: APIs.</b> El frontend le pide al backend con URLs estilo{" "}
          <span className="mono">GET /api/alumnos/3/calificaciones</span>. El backend responde con{" "}
          <span className="mono">JSON</span> (datos en formato estructurado). En el Curso 07 verás cómo se ven en código real.
        </div>
      </div>
    </>
  );
}
window.FundStep7 = FundStep7;

function Actor({ emoji, label, sub, color = "white", active }){
  return (
    <div style={{
      padding: "14px 12px",
      border: "3px solid var(--line)",
      borderRadius: 14,
      background: color,
      textAlign: "center",
      minWidth: 110,
      boxShadow: active ? "5px 5px 0 var(--line)" : "2px 2px 0 var(--line)",
      transform: active ? "translate(-2px,-2px) scale(1.03)" : "none",
      transition: "all .25s",
    }}>
      <div style={{fontSize: 30, marginBottom: 4}}>{emoji}</div>
      <div style={{fontWeight: 700, fontSize: 13}}>{label}</div>
      {sub && <div style={{fontFamily:"var(--mono)", fontSize: 10, color:"var(--ink-soft)", marginTop: 2}}>{sub}</div>}
    </div>
  );
}

function Arrow({ active, dir, label }){
  return (
    <div style={{
      padding: "0 8px",
      textAlign: "center",
      position: "relative",
      minWidth: 60,
      opacity: active ? 1 : .35,
      transition: "opacity .25s",
    }}>
      <div style={{
        fontSize: 24, fontWeight: 700,
        color: active ? "var(--coral-deep)" : "var(--ink)",
      }}>{dir === "right" ? "→" : "←"}</div>
      {label && active && (
        <div style={{
          position: "absolute", top: -16, left: 0, right: 0,
          fontFamily: "var(--mono)", fontSize: 10, fontWeight: 700,
          color: "var(--coral-deep)",
        }}>{label}</div>
      )}
    </div>
  );
}
