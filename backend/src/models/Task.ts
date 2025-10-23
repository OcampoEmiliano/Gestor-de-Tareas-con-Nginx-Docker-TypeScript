import { Schema, model, Document, Types } from 'mongoose';
import type { ITaskBase } from '../interfaces/ITask.js';

// Definición de ITaskDocument: extiende la base de campos y la interfaz de Mongoose.
// Mongoose maneja internamente _id, createdAt y updatedAt.
export interface ITaskDocument extends ITaskBase, Document {
    _id: Types.ObjectId; // Añadimos _id si necesitamos tipado estricto para ObjectId
}

const TaskSchema = new Schema<ITaskDocument>({
    titulo: { type: String, required: true, trim: true },
    descripcion: { type: String, required: true },
    estado: {
        type: String,
        enum: ['pendiente', 'completada'], // Restringe los valores posibles
        default: 'pendiente',
        required: true,
    },
}, {
    timestamps: true, // Agrega campos createdAt y updatedAt
    toJSON: {
        transform: (doc, ret) => {
            // Se utiliza el casting a 'Record<string, any>' para evitar el error de TypeScript
            // "The operand of a 'delete' operator must be optional" en modo estricto.
            const retObj = ret as Record<string, any>;

            // CRUCIAL: Mapea Mongoose's internal _id a 'id' para el frontend.
            retObj.id = retObj._id.toString(); 
            delete retObj._id;
            delete retObj.__v;
            // Retorna un objeto que coincide con ITaskResponse
        }
    }
});

export const Task = model<ITaskDocument>('Task', TaskSchema);
