# Aventura SQL — Descripción del proyecto

## La idea

Aventura SQL es una plataforma de cursos interactivos para enseñar bases de datos y programación a jóvenes y principiantes. La idea la vengo pensando desde hace tiempo, con un objetivo muy personal: crear algo que mis hijas y sus amigos pudieran usar para aprender a programar de forma visual, práctica y sin fricción.

Siempre quise que tuvieran algo mejor que los tutoriales abstractos que abundan en internet. Algo con colores, con tablas que reaccionan, con ejercicios que se sientan como resolver un puzzle y no como memorizar sintaxis.

## El proyecto de la app de colegio

Dentro de la plataforma hay un bloque dedicado a modelar y consultar la base de datos de una app de colegio (Cursos 03 y 04). Esa idea no fue mía: fue de mi hija mayor. Ella quiso construir algo real, algo que pudiera mostrar y usar. Así nació el módulo completo de modelado de una app escolar — con tablas de alumnos, cursos, comunicados, calificaciones y asistencias — y después las consultas SQL que esa app necesitaría.

Ese bloque es y será su proyecto personal. Yo le ayudo con la estructura, pero la visión es suya.

## Cómo se construyó

El contenido educativo de todos los cursos fue generado con **Claude**, iterando sobre cada paso hasta que la explicación fuera clara y el tono cercano.

El material visual — las ilustraciones, el diseño de las tarjetas, la paleta de colores, la tipografía — se creó con **Claude Design**, que permitió prototipar y refinar la estética completa de la plataforma sin salir del navegador.

Para los detalles técnicos de implementación, integración, ajustes de código y configuración, estoy usando **OpenCode con Qwen 3.7**, que me permite iterar rápido sobre el código y resolver problemas de desarrollo con contexto completo del proyecto.

## Los cursos

1. **Aprende bases de datos en 10 pasos** — De "¿qué es una BD?" a JOINs, con tablas interactivas y un playground SQL.
2. **Diseña tu propia base de datos** — Taller práctico en papel o pantalla, con temas como Discord o Minecraft.
3. **Modela una app de colegio** — Diseña el esquema SQL de una app real con DB Browser SQLite.
4. **Consulta como un pro** — Escribe las consultas que la app del curso anterior necesita.
5. **De lenguaje a app** — El mapa completo: lenguajes, frameworks, cliente-servidor, tipos de BD.
6. **Fundamentos de algoritmia** — Aprende a pensar como programador: variables, bucles, condicionales, funciones.
7. **Conecta código con tu base** — Cómo pedir datos a una base desde JavaScript y Python.

## Filosofía

- **Visual primero:** cada concepto se muestra antes de explicarse.
- **Sin instalación:** todo corre en el navegador, sin dependencias.
- **Progresivo:** cada curso asume lo aprendido en el anterior.
- **Real:** el proyecto de la app de colegio demuestra que lo que aprendes sirve para construir algo de verdad.
