//P: Pendiente, E: En curso, T: Terminada, C: Cancelada
export type EstadoTarea = "P" | "E" | "T" | "C";

export interface ITarea {
    titulo: string;
    descripcion: string;
    estado: EstadoTarea;
    dificultad: 1 | 2 | 3;
    fechaVencimiento: string;
}