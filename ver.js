import promptSync from 'prompt-sync';
const prompt = promptSync();

import { listaDeTareas } from "./listas.js"; 
import { vertareaspendientes } from "./verpendientes.js";
import { verencurso } from "./verencurso.js";
import { vertareasterminadas } from "./verterminada.js";
import { vertodas } from './vertodas.js';

export function vertareas() {
  console.clear();
  console.log("═══════════════════════════════");
  console.log("        MENÚ DE TAREAS       ");
  console.log("═══════════════════════════════");
  console.log("1️⃣  Ver todas las tareas");
  console.log("2️⃣  Pendientes");
  console.log("3️⃣  En curso");
  console.log("4️⃣  Terminadas");
  console.log("5️⃣  Volver al menú principal");
  console.log("═══════════════════════════════");

  const opcion = prompt("Ingrese una opción: ").trim();

  switch (opcion) {
    case "1":
      vertodas(); // Todas las tareas usando método mostrar()
      break;
    case "2":
      vertareaspendientes(); // Solo pendientes
      break;
    case "3":
      verencurso(); // Solo en progreso
      break;
    case "4":
      vertareasterminadas(); // Solo completadas
      break;
    case "5":
      console.log("Volviendo al menú principal...");
      break;
    default:
      console.log("Opción inválida. Por favor, intente nuevamente.");
      break;
  }
}
