const formulario = document.getElementById("formulario");
const entrada = document.getElementById("entrada");
const lista = document.getElementById("lista");
const vacio = document.getElementById("vacio");
const contador = document.getElementById("contador");
const botonesFiltro = document.querySelectorAll(".filtros button");

let tareas = JSON.parse(localStorage.getItem("tareas") || "[]");
let filtro = "todas";

function guardar() {
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

function visibles() {
  if (filtro === "pendientes") return tareas.filter(t => !t.hecha);
  if (filtro === "hechas") return tareas.filter(t => t.hecha);
  return tareas;
}

function dibujar() {
  lista.innerHTML = "";
  const mostrar = visibles();
  mostrar.forEach(t => {
    const li = document.createElement("li");
    li.className = t.hecha ? "hecha" : "";

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = t.hecha;
    check.setAttribute("aria-label", "Marcar como hecha: " + t.texto);
    check.addEventListener("change", () => { t.hecha = check.checked; guardar(); dibujar(); });

    const texto = document.createElement("span");
    texto.textContent = t.texto;

    const borrar = document.createElement("button");
    borrar.type = "button";
    borrar.className = "borrar";
    borrar.textContent = "Eliminar";
    borrar.addEventListener("click", () => { tareas = tareas.filter(x => x.id !== t.id); guardar(); dibujar(); });

    li.append(check, texto, borrar);
    lista.appendChild(li);
  });
  vacio.hidden = mostrar.length > 0;
  const pendientes = tareas.filter(t => !t.hecha).length;
  contador.textContent = pendientes === 1 ? "1 tarea pendiente" : pendientes + " tareas pendientes";
}

formulario.addEventListener("submit", e => {
  e.preventDefault();
  const texto = entrada.value.trim();
  if (!texto) return;
  tareas.push({ id: Date.now(), texto, hecha: false });
  entrada.value = "";
  guardar();
  dibujar();
});

botonesFiltro.forEach(b => b.addEventListener("click", () => {
  filtro = b.dataset.filtro;
  botonesFiltro.forEach(x => x.classList.toggle("activo", x === b));
  dibujar();
}));

dibujar();
