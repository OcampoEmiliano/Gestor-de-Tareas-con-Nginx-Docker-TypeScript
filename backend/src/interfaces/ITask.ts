// 1. ITaskBase: Contiene solo los campos que se guardan directamente en MongoDB.
// Excluimos 'id', '_id', 'createdAt', 'updatedAt'.
export interface ITaskBase {
    titulo: string;
    descripcion: string;
    estado: 'pendiente' | 'completada';
}

// 2. ITaskDTO: Data Transfer Object para la creación/edición (lo que viene en el body).
export interface ITaskDTO extends Omit<ITaskBase, 'estado'> {
    // El estado es opcional en la creación si el modelo tiene un valor por defecto.
    estado?: 'pendiente' | 'completada'; 
}

// 3. ITaskResponse: La forma que el frontend espera recibir del API (usando 'id').
export interface ITaskResponse extends ITaskBase {
    id: string; 
    createdAt: Date;
    updatedAt: Date;
}
