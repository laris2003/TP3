import { listaDeTareas } from "./listas.js"; // Importa el array listaDeTareas
import promptSync from "prompt-sync"; // Librería para leer del usuario
const prompt = promptSync(); // Inicializa prompt-sync

// Método de edición: usamos el método del prototipo de cada tarea
export function editarTarea(indice) {
  console.clear();

  if (indice >= 0 && indice < listaDeTareas.length) {
    const tarea = listaDeTareas[indice];
    console.log("═══════════════════════════════");
    console.log("       ✏️ MENÚ DE EDICIÓN       ");
    console.log("═══════════════════════════════");
    console.log("1️⃣  ✏️  Editar Título");
    console.log("2️⃣  📝  Editar Descripción");
    console.log("3️⃣  📌  Editar Estado");
    console.log("4️⃣  📅  Editar Vencimiento");
    console.log("═══════════════════════════════");

    const opcion = prompt("Ingrese una opción (1-4): ");

    switch (opcion) {
      case "1":
        const nuevoTitulo = prompt("Ingrese el nuevo título: ");
        tarea.editarCampo("titulo", nuevoTitulo);
        break;

      case "2":
        const nuevaDescripcion = prompt("Ingrese la nueva descripción: ");
        tarea.editarCampo("descripcion", nuevaDescripcion);
        break;

      case "3":
        const nuevoEstado = prompt("Ingrese el nuevo estado (pendiente, en progreso, completada): ");
        if (["pendiente", "en progreso", "completada"].includes(nuevoEstado)) {
          tarea.editarCampo("estado", nuevoEstado);
        } else {
          console.log("Estado inválido. No se realizaron cambios.");
        }
        break;

      case "4":
        const nuevaFecha = prompt("Ingrese la nueva fecha de vencimiento (YYYY-MM-DD): ");
        const fechaVencimiento = new Date(nuevaFecha);
        if (!isNaN(fechaVencimiento.getTime())) {
          tarea.editarCampo("vencimiento", fechaVencimiento);
        } else {
          console.log("Fecha inválida. No se realizaron cambios.");
        }
        break;

      default:
        console.log("Opción inválida. No se realizaron cambios.");
        break;
    }
  } else {
    console.log("Índice inválido. No se realizaron cambios.");
  }
}