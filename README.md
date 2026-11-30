# Herramientas Case: Proyecto final de Git

Repositorio del proyecto final del curso de Git. Contiene **Pendientes**, una lista de tareas web hecha con HTML, CSS y JavaScript. Permite agregar tareas,
marcarlas como hechas, eliminarlas y filtrarlas. Los datos se guardan en el
navegador (localStorage).

Proyecto final del curso de Git: se desarrolló aplicando los 11 módulos del curso
sobre un repositorio de GitHub.

## Autor

- Fco. Emmanuel Dorantes Caña (matrícula 164147), trabajo individual

## Cómo ejecutarlo

1. Clona el repositorio: `git clone git@github.com:FDorantes097/Herramientas-Case.git`
2. Abre `Pendientes/index.html` en el navegador.

## Estructura

| Archivo | Función |
|---|---|
| `Pendientes/index.html` | Estructura de la interfaz |
| `Pendientes/estilos.css` | Estilos |
| `Pendientes/app.js` | Lógica: agregar, completar, eliminar y filtrar tareas |
| `docs/presentaciones/` | Presentaciones de los módulos del curso |
| `docs/bitacora/` | Bitácora técnica con capturas de terminal |

## Flujo de trabajo: GitFlow

Se eligió GitFlow para este proyecto con estas ramas:

- `main`: versión estable, con cada versión etiquetada (`v1.0.0`, `v1.0.1`).
- `develop`: integración del trabajo en curso.
- `feature/*`: una rama por funcionalidad (interfaz, operaciones, documentación).
- `release/*`: preparación de una versión antes de pasar a `main`.
- `hotfix/*`: correcciones urgentes sobre `main`.

**Por qué GitFlow y no otro flujo:**

- Frente a *Feature-based*: GitFlow añade `develop`, `release` y `hotfix`, lo que
  separa el trabajo en curso de la versión estable y permite corregir `main` sin
  esperar a terminar lo nuevo.
- Frente a *Trunk-based*: el proyecto se entrega por versiones etiquetadas y no con
  integración continua en una sola rama, por lo que las ramas con roles definidos
  dan más orden y un historial fácil de explicar.
- El curso pide demostrar ramas, merges, conflictos y versiones; GitFlow permite
  evidenciar todo eso de forma natural.

## Versiones

- `v1.0.0`: primera versión estable.
- `v1.0.1`: mantenimiento.
Descripcion: lista de pendientes con filtros.
Descripcion: aplicacion web para gestionar tareas.
Para ejecutar Pendientes, abrir Pendientes/index.html en el navegador.

## Version

1.0.0
