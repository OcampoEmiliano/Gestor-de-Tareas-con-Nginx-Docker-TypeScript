const API_URL = '/api/tasks';

export type TaskStatus = 'pendiente' | 'completada';

export interface Task {
    id: string;
    titulo: string;
    descripcion: string;
    estado: TaskStatus;
    createdAt?: string;
    updatedAt?: string;
}

export interface TaskDTO {
    titulo: string;
    descripcion: string;
    estado?: TaskStatus;
}

/**
 * Obtiene todas las tareas del backend.
 */
export const getTasks = async (): Promise<Task[]> => {
 
    const response = await fetch(API_URL);
    if (!response.ok) {
        throw new Error(`Error ${response.status}: Fallo al obtener las tareas.`);
    }
    // NOTA: Asumiendo que el backend devuelve un arreglo de tareas.
    const data = await response.json();

    // Pequeña corrección si el backend devuelve _id en lugar de id
    if (Array.isArray(data) && data.length > 0 && data[0]._id) {
        return data.map(task => ({
            ...task,
            id: task._id // Mapea _id a id si es necesario para el frontend
        }));
    }

    return data;
};

/**
 * Crea una nueva tarea.
 */
export const createTask = async (data: TaskDTO): Promise<Task> => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!response.ok) {
        throw new Error(`Error ${response.status}: Fallo al crear la tarea. Status: ${response.status}`);
    }
    return response.json();
};

/**
 * Actualiza una tarea existente.
 */
export const updateTask = async (id: string, data: Partial<TaskDTO>): Promise<Task> => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!response.ok) {
        throw new Error(`Error ${response.status}: Fallo al actualizar la tarea.`);
    }
    return response.json();
};

/**
 * Elimina una tarea.
 */
export const deleteTask = async (id: string): Promise<void> => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
    });
    // El backend debe devolver 204 No Content para una eliminación exitosa.
    if (!response.ok && response.status !== 204) { 
        throw new Error(`Error ${response.status}: Fallo al eliminar la tarea.`);
    }
    // No hay contenido que devolver en caso de 204
};
