import { listaDeTareas } from "./listas.js";
import { agregarTarea } from "./control.js";
import { vertareas } from "./ver.js";
import { buscartarea } from "./buscar.js";

import PromptSync from "prompt-sync";
const prompt = PromptSync();

function menu() {
  console.log("-- Bienvenido a la lista de tareas --");
  const nombre = prompt("Ingrese su nombre: ");
  console.log(`Hola ${nombre}, ¿qué deseas hacer?`);

  let opcion = "";
  do {
    console.log(`
╔════════════════════════════════╗
║        🗂 MENÚ PRINCIPAL       ║
╠════════════════════════════════╣
║ 1️⃣  Ver tareas                ║
║ 2️⃣  Buscar tarea              ║
║ 3️⃣  Agregar tarea             ║
║ 4️⃣  Salir del programa        ║
╚════════════════════════════════╝
    `);

    opcion = prompt("Ingrese una opción: ");

    switch (opcion) {
      case "1":
        vertareas();
        break;
      case "2":
        buscartarea();
        break;
      case "3":
        agregarTarea();
        break;
      case "4":
        console.log("Saliendo del programa...");
        break;
      default:
        console.log(" Opción inválida.");
        break;
    }
  } while (opcion !== "4");
}

menu();
