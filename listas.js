// Función constructora
function Tarea(titulo, descripcion, estado, vencimiento, dificultad) {
    this.titulo = titulo;
    this.descripcion = descripcion;
    this.estado = estado;
    this.creacion = new Date();
    this.ultimaEdicion = new Date();
    this.vencimiento = vencimiento;
    this.dificultad = dificultad;
}

// Métodos del prototipo
Tarea.prototype.mostrar = function() {
    console.log(` ${this.titulo} - ${this.estado} (Dificultad: ${this.dificultad})`);
};

Tarea.prototype.cambiarEstado = function(nuevoEstado) {
    this.estado = nuevoEstado;
    this.ultimaEdicion = new Date();
    console.log(`La tarea "${this.titulo}" cambió a estado: ${nuevoEstado}`);
};

//  Nuevo método para editar cualquier campo
Tarea.prototype.editarCampo = function(campo, valor) {
    if (this.hasOwnProperty(campo)) {
        this[campo] = valor;
        this.ultimaEdicion = new Date();
    } else {
        console.log(`Campo "${campo}" no existe en la tarea.`);
    }
};

// Lista y funciones
const listaDeTareas = [];

function agregarTarea(tarea) {
    listaDeTareas.push(tarea);
}

function crearTarea(titulo, descripcion, estado, vencimiento, dificultad) {
    const nuevaTarea = new Tarea(titulo, descripcion, estado, vencimiento, dificultad);
    agregarTarea(nuevaTarea);
    console.log(`✅ Tarea "${titulo}" agregada correctamente.`);
}

export { listaDeTareas, agregarTarea, crearTarea, Tarea };
