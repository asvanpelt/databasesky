-- ============================================================
-- App de Colegio — Esquema SQLite
-- Generado por la Aventura SQL · Curso 03
-- Ejecuta este archivo en DB Browser for SQLite:
--   File → Open Database (o New Database) → Execute SQL → pega esto → ▶
-- ============================================================

-- 1) Institución -------------------------------------------------
CREATE TABLE colegios (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre          TEXT    NOT NULL,
  direccion       TEXT,
  telefono        TEXT,
  email_contacto  TEXT
);

-- 2) Usuarios admins (dirección, docentes) -----------------------
CREATE TABLE usuarios (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  colegio_id      INTEGER NOT NULL,
  nombre          TEXT    NOT NULL,
  email           TEXT    NOT NULL UNIQUE,
  password_hash   TEXT    NOT NULL,
  rol             TEXT    NOT NULL CHECK (rol IN ('admin','docente','direccion')),
  FOREIGN KEY (colegio_id) REFERENCES colegios(id)
);

-- 3) Suscriptores: padres y alumnos ------------------------------
CREATE TABLE suscriptores (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  colegio_id      INTEGER NOT NULL,
  nombre          TEXT    NOT NULL,
  email           TEXT,
  telefono        TEXT,
  tipo            TEXT    NOT NULL CHECK (tipo IN ('alumno','padre')),
  fecha_alta      DATE    DEFAULT CURRENT_DATE,
  FOREIGN KEY (colegio_id) REFERENCES colegios(id)
);

-- 4) Grupos: cursos, deportes, staff -----------------------------
CREATE TABLE grupos (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  colegio_id      INTEGER NOT NULL,
  nombre          TEXT    NOT NULL,
  tipo            TEXT    CHECK (tipo IN ('curso','deporte','staff','otro')) DEFAULT 'curso',
  FOREIGN KEY (colegio_id) REFERENCES colegios(id)
);

-- 5) Tabla de unión: suscriptores ↔ grupos (N:N) -----------------
CREATE TABLE suscriptores_grupos (
  suscriptor_id   INTEGER NOT NULL,
  grupo_id        INTEGER NOT NULL,
  PRIMARY KEY (suscriptor_id, grupo_id),
  FOREIGN KEY (suscriptor_id) REFERENCES suscriptores(id),
  FOREIGN KEY (grupo_id)      REFERENCES grupos(id)
);

-- 6) Relación alumno ↔ padres (también N:N) ----------------------
CREATE TABLE alumno_padres (
  alumno_id       INTEGER NOT NULL,
  padre_id        INTEGER NOT NULL,
  parentesco      TEXT,
  PRIMARY KEY (alumno_id, padre_id),
  FOREIGN KEY (alumno_id) REFERENCES suscriptores(id),
  FOREIGN KEY (padre_id)  REFERENCES suscriptores(id)
);

-- 7) Comunicados -------------------------------------------------
CREATE TABLE comunicados (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  autor_id        INTEGER NOT NULL,
  titulo          TEXT    NOT NULL,
  contenido       TEXT,
  publicado_en    DATE,
  estado          TEXT    CHECK (estado IN ('borrador','programado','publicado')) DEFAULT 'borrador',
  FOREIGN KEY (autor_id) REFERENCES usuarios(id)
);

-- 8) Comunicado → grupos destinatarios (N:N) ---------------------
CREATE TABLE comunicado_destinatarios (
  comunicado_id   INTEGER NOT NULL,
  grupo_id        INTEGER NOT NULL,
  PRIMARY KEY (comunicado_id, grupo_id),
  FOREIGN KEY (comunicado_id) REFERENCES comunicados(id),
  FOREIGN KEY (grupo_id)      REFERENCES grupos(id)
);

-- 9) Lecturas de comunicados ------------------------------------
CREATE TABLE lecturas_comunicado (
  comunicado_id   INTEGER NOT NULL,
  suscriptor_id   INTEGER NOT NULL,
  leido_en        DATE    NOT NULL,
  PRIMARY KEY (comunicado_id, suscriptor_id),
  FOREIGN KEY (comunicado_id) REFERENCES comunicados(id),
  FOREIGN KEY (suscriptor_id) REFERENCES suscriptores(id)
);

-- 10) Eventos del calendario ------------------------------------
CREATE TABLE eventos (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  colegio_id      INTEGER NOT NULL,
  titulo          TEXT    NOT NULL,
  fecha           DATE    NOT NULL,
  hora            TIME,
  lugar           TEXT,
  descripcion     TEXT,
  FOREIGN KEY (colegio_id) REFERENCES colegios(id)
);

-- 11) Materias --------------------------------------------------
CREATE TABLE materias (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre          TEXT    NOT NULL,
  curso_id        INTEGER NOT NULL,
  docente_id      INTEGER,
  FOREIGN KEY (curso_id)   REFERENCES grupos(id),
  FOREIGN KEY (docente_id) REFERENCES usuarios(id)
);

-- 12) Asistencias -----------------------------------------------
CREATE TABLE asistencias (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  alumno_id       INTEGER NOT NULL,
  materia_id      INTEGER NOT NULL,
  fecha           DATE    NOT NULL,
  estado          TEXT    CHECK (estado IN ('presente','ausente','tardanza','justificada')),
  FOREIGN KEY (alumno_id)  REFERENCES suscriptores(id),
  FOREIGN KEY (materia_id) REFERENCES materias(id)
);

-- 13) Calificaciones --------------------------------------------
CREATE TABLE calificaciones (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  alumno_id       INTEGER NOT NULL,
  materia_id      INTEGER NOT NULL,
  evaluacion      TEXT,
  nota            REAL    CHECK (nota >= 0 AND nota <= 10),
  fecha           DATE,
  FOREIGN KEY (alumno_id)  REFERENCES suscriptores(id),
  FOREIGN KEY (materia_id) REFERENCES materias(id)
);

-- 14) Menú de la cafetería --------------------------------------
CREATE TABLE menu_cafeteria (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  fecha           DATE    NOT NULL,
  comida          TEXT    NOT NULL,
  descripcion     TEXT
);

-- 15) Álbumes y fotos -------------------------------------------
CREATE TABLE albumes (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  titulo          TEXT    NOT NULL,
  fecha           DATE,
  grupo_id        INTEGER,
  FOREIGN KEY (grupo_id) REFERENCES grupos(id)
);

CREATE TABLE fotos (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  album_id        INTEGER NOT NULL,
  url             TEXT,
  descripcion     TEXT,
  FOREIGN KEY (album_id) REFERENCES albumes(id)
);

-- Índices útiles ------------------------------------------------
CREATE INDEX idx_asistencias_alumno_fecha    ON asistencias (alumno_id, fecha);
CREATE INDEX idx_calificaciones_alumno       ON calificaciones (alumno_id);
CREATE INDEX idx_comunicados_publicado       ON comunicados (publicado_en);
CREATE INDEX idx_susc_grupos                 ON suscriptores_grupos (grupo_id);

-- ✓ Listo. Ahora pasa al Curso 04 para llenar la base y consultarla.
