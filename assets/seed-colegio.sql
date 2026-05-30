-- ============================================================
-- App de Colegio — Datos de ejemplo (seed)
-- Ejecuta DESPUÉS de schema-colegio.sql en DB Browser
-- ============================================================

-- Colegio
INSERT INTO colegios (nombre, direccion, telefono, email_contacto) VALUES
  ('Colegio Heavens', 'Av. Las Flores 123', '+591-2-2345678', 'info@heavens.edu');

-- Usuarios (admins / docentes)
INSERT INTO usuarios (colegio_id, nombre, email, password_hash, rol) VALUES
  (1, 'Ana Mendoza',   'ana@heavens.edu',   'hash1', 'direccion'),
  (1, 'Beto Rojas',    'beto@heavens.edu',  'hash2', 'docente'),
  (1, 'Carla Pérez',   'carla@heavens.edu', 'hash3', 'docente'),
  (1, 'Diego Salinas', 'diego@heavens.edu', 'hash4', 'docente'),
  (1, 'Admin Sistema', 'admin@heavens.edu', 'hash5', 'admin');

-- Suscriptores: alumnos + padres
INSERT INTO suscriptores (colegio_id, nombre, email, telefono, tipo) VALUES
  (1, 'Lucía Pérez',    'lucia@gmail.com',  '70011001', 'alumno'),
  (1, 'Mateo Gómez',    'mateo@gmail.com',  '70011002', 'alumno'),
  (1, 'Sofía Ramírez',  'sofia@gmail.com',  '70011003', 'alumno'),
  (1, 'Diego Soto',     'diegoa@gmail.com', '70011004', 'alumno'),
  (1, 'Valeria Torres', 'valeria@gmail.com','70011005', 'alumno'),
  (1, 'Carmen Pérez',   'carmenp@gmail.com','70022001', 'padre'),
  (1, 'Pedro Gómez',    'pedrog@gmail.com', '70022002', 'padre'),
  (1, 'Marta Ramírez',  'martar@gmail.com', '70022003', 'padre'),
  (1, 'Juan Soto',      'juans@gmail.com',  '70022004', 'padre'),
  (1, 'Rosa Torres',    'rosat@gmail.com',  '70022005', 'padre');

-- Grupos
INSERT INTO grupos (colegio_id, nombre, tipo) VALUES
  (1, '3ro A',         'curso'),
  (1, '3ro B',         'curso'),
  (1, '4to A',         'curso'),
  (1, 'Fútbol',        'deporte'),
  (1, 'Docentes',      'staff');

-- Asociar alumnos a sus cursos
INSERT INTO suscriptores_grupos (suscriptor_id, grupo_id) VALUES
  (1, 1), (2, 1), (3, 1),        -- 3ro A: Lucía, Mateo, Sofía
  (4, 2), (5, 2),                -- 3ro B: Diego, Valeria
  (1, 4), (2, 4), (4, 4);        -- Fútbol: Lucía, Mateo, Diego

-- Relación padre → alumno
INSERT INTO alumno_padres (alumno_id, padre_id, parentesco) VALUES
  (1, 6, 'madre'),
  (2, 7, 'padre'),
  (3, 8, 'madre'),
  (4, 9, 'padre'),
  (5, 10, 'madre');

-- Comunicados
INSERT INTO comunicados (autor_id, titulo, contenido, publicado_en, estado) VALUES
  (1, 'Reunión de padres 3ro A', 'Los esperamos el viernes 30 a las 18:00 en el auditorio.', '2026-05-20', 'publicado'),
  (1, 'Suspensión de clases',    'Mañana no hay clases por feriado nacional.',                '2026-05-22', 'publicado'),
  (2, 'Examen de Matemática',    'Examen el lunes 02/06. Estudiar capítulos 4 y 5.',          '2026-05-24', 'publicado'),
  (3, 'Salida al museo',         'Viernes 06/06. Costo: 25 Bs. Confirmar asistencia.',         '2026-05-25', 'publicado'),
  (1, 'Borrador: kermesse',      'Pendiente de revisión por dirección.',                       NULL,         'borrador');

-- Comunicados → grupos
INSERT INTO comunicado_destinatarios (comunicado_id, grupo_id) VALUES
  (1, 1),
  (2, 1), (2, 2), (2, 3),
  (3, 1), (3, 2),
  (4, 1);

-- Algunas lecturas
INSERT INTO lecturas_comunicado (comunicado_id, suscriptor_id, leido_en) VALUES
  (1, 6, '2026-05-20'),
  (2, 6, '2026-05-22'), (2, 7, '2026-05-22'), (2, 8, '2026-05-23'),
  (3, 1, '2026-05-24'), (3, 2, '2026-05-24'),
  (4, 6, '2026-05-25');

-- Eventos
INSERT INTO eventos (colegio_id, titulo, fecha, hora, lugar, descripcion) VALUES
  (1, 'Reunión de padres 3ro A', '2026-05-30', '18:00', 'Auditorio', 'Primera reunión del trimestre'),
  (1, 'Feriado nacional',        '2026-05-23', NULL,    NULL,        'No hay clases'),
  (1, 'Examen de Matemática',    '2026-06-02', '08:00', 'Aula 3A',   'Cap. 4 y 5'),
  (1, 'Salida al museo',         '2026-06-06', '09:00', 'Museo de la Ciudad', 'Llevar almuerzo'),
  (1, 'Día del deporte',         '2026-06-15', '08:00', 'Cancha',    'Todo el día');

-- Materias (curso 3ro A)
INSERT INTO materias (nombre, curso_id, docente_id) VALUES
  ('Matemática',  1, 2),
  ('Lengua',      1, 3),
  ('Ciencias',    1, 4),
  ('Matemática',  2, 2),
  ('Lengua',      2, 3);

-- Asistencias (algunas semanas)
INSERT INTO asistencias (alumno_id, materia_id, fecha, estado) VALUES
  (1, 1, '2026-05-19', 'presente'),
  (1, 1, '2026-05-20', 'presente'),
  (1, 1, '2026-05-21', 'tardanza'),
  (1, 2, '2026-05-19', 'presente'),
  (1, 2, '2026-05-20', 'ausente'),
  (2, 1, '2026-05-19', 'presente'),
  (2, 1, '2026-05-20', 'presente'),
  (2, 1, '2026-05-21', 'presente'),
  (3, 1, '2026-05-19', 'ausente'),
  (3, 1, '2026-05-20', 'justificada'),
  (3, 2, '2026-05-19', 'presente'),
  (4, 4, '2026-05-19', 'presente'),
  (4, 4, '2026-05-20', 'presente'),
  (5, 4, '2026-05-19', 'ausente'),
  (5, 4, '2026-05-20', 'presente');

-- Calificaciones
INSERT INTO calificaciones (alumno_id, materia_id, evaluacion, nota, fecha) VALUES
  (1, 1, 'Práctica 1',  8.5, '2026-04-10'),
  (1, 1, 'Examen 1',    7.0, '2026-04-25'),
  (1, 2, 'Lectura',     9.0, '2026-04-12'),
  (1, 3, 'Lab 1',       6.5, '2026-04-15'),
  (2, 1, 'Práctica 1',  9.5, '2026-04-10'),
  (2, 1, 'Examen 1',    9.0, '2026-04-25'),
  (2, 2, 'Lectura',     8.0, '2026-04-12'),
  (3, 1, 'Práctica 1',  5.5, '2026-04-10'),
  (3, 1, 'Examen 1',    4.0, '2026-04-25'),
  (3, 2, 'Lectura',     7.5, '2026-04-12'),
  (4, 4, 'Práctica 1',  7.0, '2026-04-10'),
  (5, 4, 'Práctica 1',  8.5, '2026-04-10');

-- Menú de la cafetería
INSERT INTO menu_cafeteria (fecha, comida, descripcion) VALUES
  ('2026-05-25', 'Pollo al horno',     'Con arroz y ensalada'),
  ('2026-05-26', 'Pasta con tomate',   'Vegetariano'),
  ('2026-05-27', 'Pescado a la plancha','Con puré y verduras'),
  ('2026-05-28', 'Hamburguesa casera', 'Con papas al horno'),
  ('2026-05-29', 'Pizza',              'Día especial');

-- Álbumes
INSERT INTO albumes (titulo, fecha, grupo_id) VALUES
  ('Primer día de clases', '2026-03-01', NULL),
  ('Feria de ciencias',    '2026-04-22', 1),
  ('Partido de fútbol',    '2026-05-10', 4);

INSERT INTO fotos (album_id, url, descripcion) VALUES
  (1, '/img/inicio_01.jpg', 'Ingreso al colegio'),
  (1, '/img/inicio_02.jpg', 'Saludo de bienvenida'),
  (2, '/img/feria_01.jpg',  'Proyecto sobre volcanes'),
  (2, '/img/feria_02.jpg',  'Robótica'),
  (3, '/img/futbol_01.jpg', 'Equipo Heavens'),
  (3, '/img/futbol_02.jpg', 'Gol del partido');
