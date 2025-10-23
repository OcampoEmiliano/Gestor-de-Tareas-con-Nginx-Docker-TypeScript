// src/config/db.ts
import mongoose from 'mongoose';
import 'dotenv/config'; // Asegura que las variables de entorno se carguen

const connectDB = async () => {
    try {
        const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/taskmanager';

        await mongoose.connect(mongoUri);
        console.log('MongoDB conectado exitosamente.');
    } catch (error) {
        console.error('Error al conectar a MongoDB:', error);
        // Salir con fallo
        process.exit(1);
    }
};

export default connectDB;