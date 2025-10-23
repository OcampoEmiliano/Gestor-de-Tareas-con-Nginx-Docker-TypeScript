// Usamos import * as express para la compatibilidad con Node/CommonJS.
import * as express from 'express';
import type { Application } from 'express';
import 'dotenv/config';
import taskRoutes from './routes/taskRoutes.js';
import connectDB from './config/db.js';
import * as cors from 'cors';

// Conectar a la base de datos
connectDB();

const app: Application = (express as any).default ? (express as any).default() : (express as any)();

const corsFunction = (cors as any).default || cors;

const PORT = process.env.PORT || 5000;

// Middleware

// *** CORRECCIÓN CRUCIAL DE CORS: Permitir múltiples orígenes ***
const allowedOrigins = [
    'http://localhost',       // Acceso directo a Nginx desde el host
    'http://localhost:80',    // Puertos comunes
    'http://127.0.0.1',       // Otra variante de localhost
    'http://localhost:5173',  // Puerto de desarrollo si lo estás probando fuera de Docker
    // Puedes añadir el origen de tu IP pública aquí si es necesario
];

// Opcional: Para simplificar al máximo, puedes usar 'app.use(corsFunction());' sin argumentos.
// Pero siendo estrictos:
app.use(corsFunction({ 
    origin: allowedOrigins,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true
})); 

app.use(express.json()); // Permite parsear JSON en el body de las requests

// Rutas
app.use('/api/tasks', taskRoutes);

// Servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
