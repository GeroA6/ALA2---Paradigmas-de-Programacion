//Jorge Geronimo Agüero Lopez - ALA2
//Tomas Ariel Villegas - ALA2

import PromptSync from "prompt-sync";
import { ITarea, EstadoTarea } from "./models/tarea";
import {
    agregarTarea,
    editarTarea,
    eliminarTarea,
    buscarTarea,
    obtenerTareasFiltradas,
    mostrarDetallesTarea,
    hayTareas
} from "./models/gestorTareas";

const prompt = PromptSync();


function menu(): void {
    console.log("-------------------");
    console.log("Menu:");
    console.log("[1] Ver mis tareas");
    console.log("[2] Buscar una tarea");
    console.log("[3] Agregar una tarea");
    console.log("[4] Eliminar una tarea");
    console.log("[0] Salir");
}

function validacionEditarTarea(tarea: ITarea): void {
    console.log("Desea editar esta tarea? (s/n)");
    const respuesta = prompt("Respuesta: ").toLowerCase();
    if (respuesta === "s") {
        editarTareaInteractivo(tarea);
    }
}

function verMisTareas(): void {
    if (!hayTareas()) {
        console.log("No tienes tareas registradas.");
        return;
    }

    console.log("-------------------");
    console.log("¿Que tareas desea ver?");
    console.log("1. Todas las tareas");
    console.log("2. Tareas pendientes");
    console.log("3. Tareas en curso");
    console.log("4. Tareas completadas");
    console.log("-------------------");

    let opcion: string;
    do {
        opcion = prompt("Seleccione una opción: ");
    } while (!["1", "2", "3", "4"].includes(opcion));

    let tareasFiltradas: ITarea[] = obtenerTareasFiltradas(opcion);

    if (tareasFiltradas.length === 0) {
        console.log("No hay tareas para mostrar en esta categoría.");
        return;
    }

    console.log("-------------------");
    console.log(`Tareas encontradas:`);
    tareasFiltradas.forEach((t, i) => {
        console.log(`${i + 1}. ${t.titulo}`);
    });

    const indiceStr = prompt("¿De qué tarea quieres ver los detalles? (número o Enter para omitir): ");
    const indice = parseInt(indiceStr);

    if (indiceStr && !isNaN(indice) && indice > 0 && indice <= tareasFiltradas.length) {
        mostrarDetallesTarea(tareasFiltradas[indice - 1]);
        validacionEditarTarea(tareasFiltradas[indice - 1]);
    }
}

function editarTareaInteractivo(tarea: ITarea): void {
    console.log("-------------------");
    console.log(`Editando: ${tarea.titulo}`);

    const nuevoTitulo = prompt(`Ingrese el nuevo título (actual: ${tarea.titulo}): `);
    const nuevaDescripcion = prompt(`Ingrese la nueva descripción (actual: ${tarea.descripcion}): `);

    let nuevoEstado: string;
    do {
        nuevoEstado = prompt(`Ingrese el nuevo estado ([P]endiente, [E]n curso, [T]erminada, [C]ancelada) (actual: ${tarea.estado}): `).toUpperCase();
    } while (!["P", "E", "T", "C"].includes(nuevoEstado));

    let nuevaDificultad: string;
    do {
        nuevaDificultad = prompt(`Ingrese la nueva dificultad (1, 2 o 3) (actual: ${tarea.dificultad}): `);
    } while (!["1", "2", "3"].includes(nuevaDificultad));

    const nuevaFechaVencimiento = prompt(`Ingrese la nueva fecha de vencimiento (YYYY-MM-DD) (actual: ${tarea.fechaVencimiento}): `);

    editarTarea(tarea, {
        titulo: nuevoTitulo || tarea.titulo,
        descripcion: nuevaDescripcion || tarea.descripcion,
        estado: nuevoEstado as EstadoTarea,
        dificultad: (nuevaDificultad ? Number(nuevaDificultad) : tarea.dificultad) as 1 | 2 | 3,
        fechaVencimiento: nuevaFechaVencimiento || tarea.fechaVencimiento
    });

    console.log("Tarea editada exitosamente.");
}

function agregarTareaInteractivo(): void {
    console.log("-------------------");
    const titulo = prompt("Ingrese el título de la tarea: ");
    const descripcion = prompt("Ingrese la descripción de la tarea: ");

    let estado: string;
    do {
        estado = prompt("Ingrese el estado ([P]endiente, [E]n curso, [T]erminada, [C]ancelada): ").toUpperCase();
    } while (!["P", "E", "T", "C"].includes(estado));

    let dificultad: string;
    do {
        dificultad = prompt("Ingrese la dificultad (1, 2 o 3): ");
    } while (!["1", "2", "3"].includes(dificultad));

    const fechaVencimiento = prompt("Ingrese la fecha de vencimiento (YYYY-MM-DD): ");

    const nuevaTarea: ITarea = {
        titulo,
        descripcion,
        estado: estado as EstadoTarea,
        dificultad: Number(dificultad) as 1 | 2 | 3,
        fechaVencimiento
    };

    agregarTarea(nuevaTarea);
    console.log("Tarea agregada exitosamente.");
}

function buscarTareaInteractivo(): void {
    console.log("-------------------");
    const busqueda = prompt("Ingrese el título o parte del título de la tarea a buscar: ");
    const encontradas: ITarea[] = buscarTarea(busqueda);

    if (encontradas.length === 0) {
        console.log("No se encontraron tareas con ese título.");
        return;
    }

    console.log("Tareas encontradas:");
    encontradas.forEach((t, i) => {
        console.log(`${i + 1}. ${t.titulo}`);
    });

    const indiceStr = prompt("¿De qué tarea quieres ver los detalles? (número o Enter para omitir): ");
    const indice = parseInt(indiceStr);

    if (indiceStr && !isNaN(indice) && indice > 0 && indice <= encontradas.length) {
        mostrarDetallesTarea(encontradas[indice - 1]);
        validacionEditarTarea(encontradas[indice - 1]);
    }
}

function eliminarTareaInteractivo(): void {
    console.log("-------------------");
    const tituloEliminar = prompt("Ingrese el título **exacto** de la tarea a eliminar: ");

    const eliminada = eliminarTarea(tituloEliminar);

    if (eliminada) {
        console.log("Tarea eliminada exitosamente.");
    } else {
        console.log("No se encontró ninguna tarea con ese título.");
    }
}

function main(): void {
    let option: string;
    do {
        menu();
        console.log("-------------------");
        option = prompt("Seleccione una opción: ");
        switch (option) {
            case "1":
                verMisTareas();
                break;
            case "2":
                buscarTareaInteractivo();
                break;
            case "3":
                agregarTareaInteractivo();
                break;
            case "4":
                eliminarTareaInteractivo();
                break;
            case "0":
                console.log("Saliendo...");
                break;
            default:
                console.log("Opción no válida");
        }
    } while (option !== "0");
}

main();