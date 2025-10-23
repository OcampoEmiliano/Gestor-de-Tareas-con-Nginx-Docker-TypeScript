# Gestor de Tareas Full-Stack con Balanceo de Carga (CRUD)

Este proyecto implementa un completo Gestor de Tareas (CRUD) utilizando una arquitectura moderna basada en Node.js, TypeScript y React, orquestada y escalada con Docker Compose y Nginx para el balanceo de carga.

## Características del Proyecto

    -Frontend: React + Vite (Modularizado con TypeScript)

    -Backend: Node.js + Express + TypeScript (API RESTful)

    -Base de Datos: MongoDB (Persistencia de datos)

    Orquestación/Despliegue: Docker Compose

    Servidor Web: Nginx (Sirve el frontend estático y actúa como Reverse Proxy/Load Balancer).

    Escalabilidad: Implementación de balanceo de carga Round-Robin en el backend con dos instancias.
## Estructura del proyecto

task-manager-project/
├── backend/
│   ├── Dockerfile          <-- Define la imagen de Node.js
│   └── src/                <-- Código fuente del backend
├── frontend/
│   ├── Dockerfile          <-- Multi-Stage Build (React -> Nginx)
│   ├── nginx.conf          <-- Configura el Proxy y el Balanceo de Carga
│   └── src/                <-- Código fuente de React
├── docker-compose.yml      <-- Orquestación de los 4 servicios
└── README.md

## Requisitos Previos

Antes de comenzar, asegúrate de tener instalado y ejecutándose:

    Node.js y NPM

    Docker Desktop (incluye Docker Engine y Docker Compose).

## Configuración y Puesta en Marcha

El proyecto está diseñado para ser iniciado con un solo comando usando Docker Compose.

1. Variables de Entorno

Crea un archivo .env dentro de la carpeta backend/ con las siguientes variables (aunque Docker Compose ya las sobrescribe, es buena práctica mantenerlas para el desarrollo local fuera de Docker):

2. Ejecutar el Stack

Navega a la carpeta raíz del proyecto (Gestor-de-Tareas-con-Nginx,Docker-TypeScript) en tu terminal y ejecuta:

```
docker-compose up --build
```

3. Acceso a la Aplicación

La aplicación completa es accesible a través del puerto 80 expuesto por Nginx:

Frontend (Nginx)	http://localhost/	Único punto de entrada.
Backend API	http://localhost/api/tasks	Nginx actúa como Reverse Proxy.
MongoDB	mongodb://localhost:27017	Solo para herramientas de gestión (ej. MongoDB Compass).

## Detener y Limpiar

Para detener y eliminar todos los contenedores, redes y volúmenes:
Bash

 Detiene los contenedores y elimina la red
 ```
 docker-compose down
 
 ```


 Detiene los contenedores, elimina la red Y elimina los datos de MongoDB (volumen 'mongo_data')
```
docker-compose down -v
```