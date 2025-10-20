import { listaDeTareas } from "./listas.js"; // Array de tareas

export function vertareasterminadas() {
    console.clear();
    console.log("═══════════════════════════════");
    console.log("       TAREAS TERMINADAS       ");
    console.log("═══════════════════════════════");

    const terminadas = listaDeTareas.filter(tarea => tarea.estado === "completada");

    if (terminadas.length === 0) {
        console.log("No hay tareas completadas.");
    } else {
        terminadas.forEach(tarea => tarea.mostrar()); // usamos el método del prototipo
    }
}
