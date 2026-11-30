# Pendientes

Lista de tareas web hecha con HTML, CSS y JavaScript. Permite agregar tareas,
marcarlas como hechas, eliminarlas y filtrarlas. Los datos se guardan en el
navegador (localStorage).

Proyecto final del curso de Git: se desarrolló aplicando los 11 módulos del curso
sobre un repositorio de GitHub.

## Autor

- [Tu nombre completo]

## Cómo ejecutarlo

1. Clona el repositorio: `git clone git@github.com:USUARIO/REPO.git`
2. Abre `index.html` en el navegador.

## Estructura

| Archivo | Función |
|---|---|
| `index.html` | Estructura de la interfaz |
| `estilos.css` | Estilos |
| `app.js` | Lógica: agregar, completar, eliminar y filtrar tareas |
| `docs/` | Presentaciones y bitácora técnica del curso |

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
