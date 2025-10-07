import { ITarea } from "./tarea";
let tareas: ITarea[] = [];

export function agregarTarea(nuevaTarea: ITarea): void {
    tareas.push(nuevaTarea);
}

export function editarTarea(tarea: ITarea, cambios: Partial<ITarea>): void {
    tarea.titulo = cambios.titulo ?? tarea.titulo;
    tarea.descripcion = cambios.descripcion ?? tarea.descripcion;
    tarea.estado = cambios.estado ?? tarea.estado;
    tarea.dificultad = cambios.dificultad ?? tarea.dificultad;
    tarea.fechaVencimiento = cambios.fechaVencimiento ?? tarea.fechaVencimiento;
}

export function eliminarTarea(titulo: string): boolean {
    const index = tareas.findIndex(t => t.titulo === titulo);
    if (index !== -1) {
        tareas.splice(index, 1);
        return true;
    }
    return false;
}

export function buscarTarea(texto: string): ITarea[] {
    return tareas.filter(t => t.titulo.toLowerCase().includes(texto.toLowerCase()));
}

export function obtenerTareasFiltradas(opcion: string): ITarea[] {
    switch (opcion) {
        case "2":
            return tareas.filter(t => t.estado === "P");
        case "3":
            return tareas.filter(t => t.estado === "E");
        case "4":
            return tareas.filter(t => t.estado === "T");
        default:
            return tareas;
    }
}

export function mostrarDetallesTarea(tarea: ITarea): void {
    console.log("-------------------");
    console.log(`Título: ${tarea.titulo}`);
    console.log(`Descripción: ${tarea.descripcion}`);
    console.log(`Estado: ${tarea.estado}`);
    console.log(`Dificultad: ${tarea.dificultad}`);
    console.log(`Fecha de vencimiento: ${tarea.fechaVencimiento}`);
}

export function hayTareas(): boolean {
  return tareas.length > 0;
}
