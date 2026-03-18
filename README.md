# Examen Final - Futbol
#  FutbolPro - Sistema de Gestión Deportiva

FutbolPro es una plataforma integral diseñada para la administración de equipos, jugadores y encuentros futbolísticos. Este proyecto fue desarrollado como parte del Examen Final 2026, utilizando una arquitectura moderna basada en micro-contenedores.

---

##  Tecnologías Utilizadas

### Backend
- Framework: .NET 8 Web API  
- ORM: Entity Framework Core con PostgreSQL  
- Documentación: Swagger UI para pruebas de endpoints  
- Arquitectura: Controladores con Inyección de Dependencias  

### Frontend
- Framework: React 18 + Vite 8 + TypeScript  
- Estilos: Tailwind CSS 4 (Modern UI)  
- Estado y Cache: TanStack Query (React Query)  
- Iconografía: Lucide React  

### Infraestructura
- Contenedores: Docker & Docker Compose  
- Base de Datos: PostgreSQL 15  

---

##  Instalación y Configuración

Sigue estos pasos para poner en marcha el proyecto en menos de 5 minutos.

### 1. Requisitos Previos
Asegúrate de tener instalado:
- Docker Desktop (Activo y corriendo)
- Git

### 2. Clonar el Repositorio

git clone https://github.com/Zuri3149a/ExFinal-Futbol.git 
cd Examen-Final  

### 3. Levantar la Infraestructura

docker-compose up --build  

Docker se encargará de descargar las imágenes, compilar el código y configurar la base de datos automáticamente.

---

##  Cómo Acceder al Sistema

Una vez que los contenedores estén en estado Running, puedes acceder a través de las siguientes URLs:

| Módulo            | URL de Acceso                 |
|-------------------|-------------------------------|
| Frontend (Web)    | http://localhost:3000         |
| Backend (Swagger) | http://localhost:5000/swagger |
| Base de Datos     | localhost:5432 (User: admin_futbol) |

---

##  Estructura del Proyecto

/Backend → Código fuente en C# y lógica de negocio  
/Frontend → Aplicación React SPA (Single Page Application)  
/DbScripts → Archivos SQL de inicialización para PostgreSQL (init.sql)  
docker-compose.yml → Orquestación de los servicios  

---

##  Solución de Problemas Comunes (FAQ)

### ¿La base de datos no se actualiza con los cambios del SQL?
Docker guarda la persistencia en un volumen. Para resetear la base de datos por completo, usa:

docker-compose down -v  
docker-compose up  

### ¿Error 500 al listar jugadores o partidos?
El sistema implementa [JsonIgnore] y ReferenceHandler.IgnoreCycles para evitar referencias circulares en las relaciones Muchos a Muchos de Entity Framework.

---

##  Autor

Alexander Gutierrez Aguayo  
Desarrollo Full-Stack - 2026
