import { listaDeTareas } from "./listas.js"; // Array de tareas

export function verencurso() {
  console.clear();
  console.log("═══════════════════════════════");
  console.log("        TAREAS EN CURSO       ");
  console.log("═══════════════════════════════");

  const tareasEnCurso = listaDeTareas.filter(t => t.estado === "en progreso");

  if (tareasEnCurso.length === 0) {
    console.log("No hay tareas en curso.");
  } else {
    tareasEnCurso.forEach(tarea => tarea.mostrar()); // método del prototipo
  }
}
