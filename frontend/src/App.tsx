// src/App.tsx
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import {
    Task,
    TaskDTO,
    getTasks,
    createTask,
    updateTask,
    deleteTask
} from './api/tasksApi';

export default function App() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [apiError, setApiError] = useState<string | null>(null);
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [isSaving, setIsSaving] = useState<boolean>(false);

    // Función para recargar la lista de tareas
    const fetchTasks = useCallback(async () => {
        setLoading(true);
        setApiError(null);
        try {
            const data = await getTasks();
            // Ordenar para mejor UX: Pendientes primero
            const sortedData = data.sort((a, b) => {
                if (a.estado === 'pendiente' && b.estado === 'completada') return -1;
                if (a.estado === 'completada' && b.estado === 'pendiente') return 1;
                return new Date(a.createdAt!).getTime() - new Date(b.createdAt!).getTime();
            });
            setTasks(sortedData);
        } catch (err: any) {
            console.error('Error fetching tasks:', err);
            setApiError(err.message || 'Error desconocido al cargar las tareas.');
        } finally {
            setLoading(false);
        }
    }, []);

    // Carga inicial
    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    // Handler para guardar (crear o editar)
    const handleSaveTask = async (taskData: TaskDTO) => {
        setIsSaving(true);
        setApiError(null);
        try {
            let updatedTask: Task;
            if (editingTask) {
                // Editar
                updatedTask = await updateTask(editingTask.id, taskData);
                setTasks(prev => prev.map(t => (t.id === editingTask.id ? updatedTask : t)));
                setEditingTask(null); // Sale del modo edición
            } else {
                // Crear
                updatedTask = await createTask(taskData);
                setTasks(prev => [...prev, updatedTask]);
            }
        } catch (err: any) {
            setApiError(err.message || `Error al ${editingTask ? 'actualizar' : 'crear'} la tarea.`);
        } finally {
            setIsSaving(false);
            // Volver a cargar/ordenar para asegurar la consistencia del estado
            fetchTasks(); 
        }
    };

    // Handler para eliminar
    const handleDeleteTask = async (id: string) => {
        const confirmDelete = window.confirm('¿Está seguro que desea eliminar esta tarea?');
        if (!confirmDelete) return;

        setIsSaving(true);
        setApiError(null);
        try {
            await deleteTask(id);
            setTasks(prev => prev.filter(t => t.id !== id));
        } catch (err: any) {
            setApiError(err.message || 'Error al eliminar la tarea.');
        } finally {
            setIsSaving(false);
        }
    };

    // Handler para cambiar el estado (usa el handler de guardar internamente)
    const handleToggleStatus = async (task: Task) => {
        const newStatus = task.estado === 'completada' ? 'pendiente' : 'completada';
        const data: TaskDTO = { ...task, estado: newStatus, titulo: task.titulo, descripcion: task.descripcion };
        await handleSaveTask(data);
    };

    const taskCount = useMemo(() => tasks.length, [tasks]);

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-8 font-sans">
            <div className="max-w-4xl mx-auto">
                <header className="text-center mb-10">
                    <h1 className="text-4xl font-extrabold text-indigo-700">Gestor de Tareas 🚀</h1>
                    <p className="text-gray-500 mt-2">Tareas Totales: {taskCount}</p>
                </header>

                {/* Mensajes de Estado y Error */}
                {apiError && (
                    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4 rounded" role="alert">
                        <p className="font-bold">Error de Conexión o Petición</p>
                        <p>{apiError}</p>
                    </div>
                )}
                {loading && !isSaving && (
                    <div className="flex items-center justify-center p-4 mb-4 text-indigo-700 font-semibold bg-indigo-100 rounded-lg">
                        Cargando tareas...
                    </div>
                )}

                {/* Componente Modular: Formulario (Creación/Edición) */}
                <TaskForm
                    initialData={editingTask}
                    onSave={handleSaveTask}
                    onCancel={() => setEditingTask(null)}
                    isLoading={isSaving}
                />

                {/* Componente Modular: Listado de Tareas */}
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Listado de Tareas</h2>
                <TaskList
                    tasks={tasks}
                    onEdit={setEditingTask}
                    onDelete={handleDeleteTask}
                    onToggleStatus={handleToggleStatus}
                />
            </div>
        </div>
    );
}