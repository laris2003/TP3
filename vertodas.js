import { listaDeTareas } from "./listas.js";
import { editarTarea } from "./editar.js";
import PromptSync from "prompt-sync";
const prompt = PromptSync();

export function vertodas() {
    console.clear();
    console.log("═══════════════════════════════");
    console.log("          TODAS LAS TAREAS      ");
    console.log("═══════════════════════════════");

    if (listaDeTareas.length === 0) {
        console.log("No hay tareas registradas.");
        return;
    }

    // Mostrar listado de tareas con índice
    listaDeTareas.forEach((tarea, i) => {
        console.log(`📌 [${i}] ${tarea.titulo || "(Sin título)"}`);
    });

    const indiceTareas = prompt("Ingrese el índice de la tarea que desea ver: "); 
    verTarea(parseInt(indiceTareas));
}

export function verTarea(indice) {
    console.clear();
    if (indice >= 0 && indice < listaDeTareas.length) {
        const tarea = listaDeTareas[indice];
        tarea.mostrar(); // usamos el método del prototipo para mostrar detalles

        console.log("═══════════════════════════════");
        console.log("¿Desea editar algo?");
        console.log("1 - Sí");
        console.log("0 - No");
        console.log("═══════════════════════════════");

        const opcion = prompt("Ingrese una opción: ");
        if (opcion === "1") {
            editarTarea(indice);
        }
    } else {
        console.log("Índice inválido.");
    }
}
	