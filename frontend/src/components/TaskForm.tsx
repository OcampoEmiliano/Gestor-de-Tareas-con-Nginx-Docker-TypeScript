// src/components/TaskForm.tsx
import React, { useState, useEffect } from 'react';
import { Task, TaskDTO } from '../api/tasksApi';

interface TaskFormProps {
    initialData: Task | null;
    onSave: (data: TaskDTO) => Promise<void>;
    onCancel: () => void;
    isLoading: boolean;
}

/**
 * Componente para crear y editar tareas.
 */
const TaskForm: React.FC<TaskFormProps> = ({ initialData, onSave, onCancel, isLoading }) => {
    const [title, setTitle] = useState(initialData?.titulo || '');
    const [description, setDescription] = useState(initialData?.descripcion || '');
    const isEditMode = initialData !== null;

    // Sincroniza el estado interno cuando cambia la tarea en edición
    useEffect(() => {
        setTitle(initialData?.titulo || '');
        setDescription(initialData?.descripcion || '');
    }, [initialData]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !description.trim()) {
            alert('Ambos campos (Título y Descripción) son obligatorios.');
            return;
        }

        const data: TaskDTO = {
            titulo: title.trim(),
            descripcion: description.trim(),
            // Mantenemos el estado actual si estamos editando, o lo dejamos para el default del backend si creamos
            estado: initialData?.estado || 'pendiente' 
        };

        await onSave(data);

        // Resetear el formulario solo si estamos creando o después de editar
        if (!isEditMode) {
            setTitle('');
            setDescription('');
        }
    };

    return (
        <div className="p-4 bg-white shadow-xl rounded-lg mb-8 border-t-4 border-indigo-600">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
                {isEditMode ? 'Editar Tarea' : 'Crear Nueva Tarea'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* ... (Implementación del formulario) ... */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Título</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Título de la tarea"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                        disabled={isLoading}
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Descripción</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Descripción detallada"
                        rows={3}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border resize-none"
                        disabled={isLoading}
                        required
                    />
                </div>
                <div className="flex space-x-3">
                    <button
                        type="submit"
                        className={`px-4 py-2 text-white font-semibold rounded-lg shadow-md transition duration-150 ease-in-out ${isLoading ? 'bg-indigo-400' : 'bg-indigo-600 hover:bg-indigo-700'}`}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Guardando...' : (isEditMode ? 'Guardar Cambios' : 'Crear Tarea')}
                    </button>
                    {isEditMode && (
                        <button
                            type="button"
                            onClick={onCancel}
                            className="px-4 py-2 text-gray-700 bg-gray-200 font-semibold rounded-lg shadow-md hover:bg-gray-300 transition duration-150 ease-in-out"
                            disabled={isLoading}
                        >
                            Cancelar Edición
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default TaskForm;