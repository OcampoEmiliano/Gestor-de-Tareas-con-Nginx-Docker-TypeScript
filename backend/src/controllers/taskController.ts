import type { Request, Response } from 'express';
import { Task } from '../models/Task.js';
import type { ITaskDTO } from '../interfaces/ITask.js';

// 1. Crear una nueva tarea (POST /api/tasks)
export const createTask = async (req: Request<{}, {}, ITaskDTO>, res: Response) => {
    try {
        const { titulo, descripcion } = req.body;
        
        if (!titulo || !descripcion) {
            return res.status(400).json({ msg: 'Titulo y descripcion son requeridos.' });
        }

        const newTask = new Task({
            titulo,
            descripcion,
            // estado: 'pendiente' (se usa el default del modelo)
        });

        const savedTask = await newTask.save();
        // 201 Created
        res.status(201).json(savedTask.toJSON()); 
    } catch (error) {
        // 500 Internal Server Error
        res.status(500).json({ msg: 'Error al crear la tarea.', error }); 
    }
};

// 2. Listar todas las tareas (GET /api/tasks)
export const getTasks = async (req: Request, res: Response) => {
    try {
        const tasks = await Task.find({});
        // 200 OK
        res.status(200).json(tasks.map(task => task.toJSON())); 
    } catch (error) {
        res.status(500).json({ msg: 'Error al obtener las tareas.', error });
    }
};

// 3. Editar una tarea (PUT /api/tasks/:id)
export const updateTask = async (req: Request<{ id: string }, {}, ITaskDTO>, res: Response) => {
    try {
        const taskId = req.params.id;
        const updates: ITaskDTO = req.body;

        const updatedTask = await Task.findByIdAndUpdate(
            taskId,
            updates,
            { new: true, runValidators: true } // new: true devuelve el doc modificado
        );

        if (!updatedTask) {
            // 404 Not Found
            return res.status(404).json({ msg: 'Tarea no encontrada.' }); 
        }

        // 200 OK
        res.status(200).json(updatedTask.toJSON()); 
    } catch (error) {
        // Por ejemplo, si el 'estado' no es válido (pendiente/completada)
        res.status(400).json({ msg: 'Error al actualizar la tarea o datos inválidos.', error });
    }
};

// 4. Eliminar una tarea (DELETE /api/tasks/:id)
export const deleteTask = async (req: Request<{ id: string }>, res: Response) => {
    try {
        const taskId = req.params.id;

        const deletedTask = await Task.findByIdAndDelete(taskId);

        if (!deletedTask) {
            // 404 Not Found
            return res.status(404).json({ msg: 'Tarea no encontrada.' });
        }

        // 204 No Content (Éxito sin retornar cuerpo)
        res.status(204).send(); 
    } catch (error) {
        res.status(500).json({ msg: 'Error al eliminar la tarea.', error });
    }
};