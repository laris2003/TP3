import { listaDeTareas } from "./listas.js"; // Array de tareas
import promptSync from "prompt-sync";
const prompt = promptSync();

export function buscartarea() {
  console.clear();
  const tituloBuscado = prompt("Ingrese el título de la tarea que desea buscar: ").toLowerCase();

  // Filtramos las tareas que coincidan parcialmente con el título
  const resultados = listaDeTareas.filter(tarea =>
    tarea.titulo.toLowerCase().includes(tituloBuscado)
  );

  if (resultados.length === 0) {
    console.log("No se encontraron tareas con ese título.");
  } else {
    console.log(`✅ Se encontraron ${resultados.length} tarea(s):`);
    resultados.forEach(tarea => tarea.mostrar()); // usamos el método del prototipo
  }
}
