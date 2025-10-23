// src/routes/taskRoutes.ts
import { Router } from 'express';
import { createTask, getTasks, updateTask, deleteTask } from '../controllers/taskController.js';

const router = Router();

// CRUD Endpoints en /api/tasks
router.route('/')
    .get(getTasks)    // Listar
    .post(createTask); // Crear

router.route('/:id')
    .put(updateTask)    // Editar
    .delete(deleteTask); // Eliminar

export default router;