# Mini Ecommerce - Prueba Técnica FullStack
Esta es mi prueba tecnica Que se trata sobre un mini ecommerce que se basa en conectar un frontend en react con un backend en FastApi.

# Tecnologías Utilizadas
- Frontend: React + TypeScript + Vite.
- Estado Global: Zustand 
- Backend: Python + FastAPI.
- Base de Datos: SQLite.

# Instalación y Ejecución

# 1. Levantar el Backend
1. Ir a la carpeta: `cd backend`
2. Activar entorno virtual: `venv\Scripts\activate` (Windows) o `source venv/bin/activate` (Mac/Linux)
3. Instalar dependencias: `pip install fastapi uvicorn pydantic`
4. Ejecutar el servidor: `uvicorn main:app --reload --port 3323`

# 2. Levantar el Frontend
1. Ir a la carpeta: `cd frontend`
2. Instalar dependencias: `npm install`
3. Ejecutar el proyecto: `npm run dev`

# Cómo visualizar los datos guardados
Para Poder ver que los carritos se están guardando correctamente en la base de datos se recomienda:
1. Extensión de Visualestudio: Instalar la extensión **"SQLite Viewer"**. 
2. Abrir la DB: Una vez instalada, haz clic en el archivo database.db dentro de VS Code.
