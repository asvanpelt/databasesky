# Aventura SQL

Plataforma educativa interactiva para aprender bases de datos y programación, pensada para jóvenes y principiantes.

## Origen

Este proyecto nace de una idea que vengo madurando desde hace tiempo: crear material educativo de programación accesible y visual para mis hijas y sus amigos. La meta es que aprendan haciendo, con cursos interactivos que se sientan más como un juego que como una clase.

La sección de la **app de colegio** (Cursos 03 y 04) es idea y será proyecto personal de mi hija mayor — ella decidió que quería construir algo real, y desde ahí nació el módulo completo de modelado y consultas sobre una base de datos escolar.

## Stack y herramientas

- **Frontend:** HTML + React 18 (vía CDN, sin build step) + Babel standalone
- **Estilos:** CSS custom con variables, diseño responsive
- **Contenido educativo:** generado con [Claude](https://claude.ai)
- **Diseño visual y material gráfico:** creado con [Claude Design](https://claude.ai)
- **Detalles técnicos y desarrollo:** con [OpenCode](https://opencode.ai) usando Qwen 3.7

## Estructura

| Archivo | Contenido |
|---|---|
| `index.html` | Hub principal con navegación a todos los cursos |
| `curso.html` | Curso 01 — Aprende bases de datos en 10 pasos |
| `taller.html` | Curso 02 — Diseña tu propia base de datos (taller imprimible) |
| `modelo-colegio.html` | Curso 03 — Modela una app de colegio |
| `consultas-colegio.html` | Curso 04 — Consulta como un pro |
| `fundamentos-app.html` | Curso 05 — De lenguaje a app |
| `algoritmia.html` | Curso 06 — Fundamentos de algoritmia |
| `conecta-codigo.html` | Curso 07 — Conecta código con tu base |

### Directorios

- `steps/` — Componentes JSX del curso 01
- `modelo/` — Componentes JSX del curso 03
- `consultas/` — Componentes JSX del curso 04
- `fundamentos/` — Componentes JSX del curso 05
- `conecta/` — Componentes JSX del curso 07
- `algoritmia/` — Componentes JSX del curso 06
- `assets/` — Recursos estáticos

## Uso

No requiere instalación. Abre `index.html` en un navegador o sirve con cualquier servidor estático:

```bash
npx serve .
# o
python3 -m http.server 8000
```

## Licencia

**Código fuente:** [MIT License](LICENSE)  
**Contenido educativo:** [CC-BY-SA 4.0](LICENSE-CONTENT)

**Autor:** Jorge Verón — [lab.ereerea.com](https://lab.ereerea.com)
