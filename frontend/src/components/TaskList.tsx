// src/components/TaskList.tsx
import React from 'react';
import { Task } from '../api/tasksApi';

interface TaskListProps {
    tasks: Task[];
    onEdit: (task: Task) => void;
    onDelete: (id: string) => Promise<void>;
    onToggleStatus: (task: Task) => Promise<void>;
}

/**
 * Componente para mostrar la lista de tareas.
 */
const TaskList: React.FC<TaskListProps> = ({ tasks, onEdit, onDelete, onToggleStatus }) => {
    if (tasks.length === 0) {
        return <p className="text-center text-gray-500 p-6 bg-gray-50 rounded-lg">No hay tareas. ¡Crea una nueva para empezar!</p>;
    }

    return (
        <div className="space-y-4">
            {tasks.map((task) => {
                const isCompleted = task.estado === 'completada';
                return (
                    <div
                        key={task.id}
                        className={`flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 rounded-lg shadow-md transition duration-300 ${isCompleted ? 'bg-green-50 border-l-4 border-green-500 opacity-70' : 'bg-white border-l-4 border-indigo-500 hover:shadow-lg'}`}
                    >
                        <div className="flex-1 min-w-0 pr-4 mb-2 sm:mb-0">
                            <h3 className={`text-lg font-semibold ${isCompleted ? 'text-green-800 line-through' : 'text-gray-800'}`}>
                                {task.titulo}
                            </h3>
                            <p className="text-sm text-gray-500 truncate">{task.descripcion}</p>
                            <span className={`inline-block mt-1 px-2 py-0.5 text-xs font-medium rounded-full ${isCompleted ? 'bg-green-200 text-green-800' : 'bg-indigo-200 text-indigo-800'}`}>
                                {task.estado.toUpperCase()}
                            </span>
                        </div>
                        <div className="flex space-x-2">
                            <button
                                onClick={() => onToggleStatus(task)}
                                className={`px-3 py-1 text-sm rounded transition duration-150 ease-in-out ${isCompleted ? 'bg-yellow-500 hover:bg-yellow-600 text-white' : 'bg-green-500 hover:bg-green-600 text-white'}`}
                                title={isCompleted ? 'Marcar como Pendiente' : 'Marcar como Completada'}
                            >
                                {isCompleted ? 'Pendiente' : 'Completar'}
                            </button>
                            <button
                                onClick={() => onEdit(task)}
                                className="px-3 py-1 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded transition duration-150 ease-in-out"
                                title="Editar Tarea"
                            >
                                Editar
                            </button>
                            <button
                                onClick={() => onDelete(task.id)}
                                className="px-3 py-1 text-sm bg-red-500 hover:bg-red-600 text-white rounded transition duration-150 ease-in-out"
                                title="Eliminar Tarea"
                            >
                                Eliminar
                            </button>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default TaskList;