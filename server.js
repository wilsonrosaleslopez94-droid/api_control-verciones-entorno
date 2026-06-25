const express = require("express");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || 'API Web';
const APP_ENV = process.env.NODE_ENV || 'desarrollo'; // Corregido nombre

// Ruta principal
app.get('/', (req, res) => {
    res.status(200).json({
        aplicacion: APP_NAME,
        entorno: APP_ENV,
        puerto: PORT,
        descripcion: 'ruta para verificar el entorno'
    });
});

// Estado del proyecto
app.get("/api/proyecto", (req, res) => {
    res.status(200).json({
        aplicacion: APP_NAME,
        modulo: 'Arquitectura web',
        tema: 'control de versiones y entornos', // Corregida ortografía
        descripcion: ['Node.js', 'Express', 'Dotenv', 'Git', 'GitHub']
    });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({
        mensaje: 'Ruta no encontrada',
        ruta: req.originalUrl
    });
});

// Inicio del servidor
app.listen(PORT, () => {
    console.log(`${APP_NAME} ejecutándose en http://localhost:${PORT}`); 
    console.log(`Entorno actual: ${APP_ENV}`);
});