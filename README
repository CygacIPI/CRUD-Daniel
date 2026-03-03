# CRUD de tareas con autenticación

Este proyecto es una aplicación web de gestión de tareas (CRUD) que incluye un sistema completo de usuarios con autenticación segura y persistencia de datos.

## Tecnologías Utilizadas

- Backend: Node.js y Express.
- Base de Datos: SQLite (mediante la librería `sqlite3`).
- Seguridad: Cifrado de contraseñas con `bcryptjs` y manejo de sesiones mediante `cookie-parser`.
- Frontend: HTML5, CSS3 (Glassmorphism design) y JavaScript Vanilla.

## Características de Seguridad

1. Cifrado de Datos: Las contraseñas no se almacenan en texto plano. Se utiliza un algoritmo de hashing con Salt para garantizar que la información del usuario esté protegida incluso si la base de datos se ve comprometida.
2. Protección de Rutas: El sistema cuenta con un middleware de autenticación que impide que usuarios no logueados accedan, editen o eliminen tareas.
3. Persistencia: Gracias a SQLite, los datos se mantienen guardados de forma local en el archivo `tareas.db` dentro de la carpeta `/database`.

## Estructura del Proyecto

```text
├── database/         # Archivo de base de datos SQLite
├── public/           # Archivos estáticos (HTML, CSS, JS)
│   ├── index.html    # Vista principal de tareas
│   ├── login.html    # Vista de inicio de sesión
│   └── register.html # Vista de registro
├── server.js         # Servidor Express y lógica de API
└── package.json      # Dependencias del proyecto