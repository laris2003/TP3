import { listaDeTareas } from "./listas.js"; // Array de tareas

export function vertareaspendientes() {
    console.clear();
    console.log("═══════════════════════════════");
    console.log("       TAREAS PENDIENTES       ");
    console.log("═══════════════════════════════");

    const pendientes = listaDeTareas.filter(tarea => tarea.estado === "pendiente");

    if (pendientes.length === 0) {
        console.log("No hay tareas pendientes.");
    } else {
        pendientes.forEach(tarea => tarea.mostrar()); // usamos el método del prototipo
    }
}
