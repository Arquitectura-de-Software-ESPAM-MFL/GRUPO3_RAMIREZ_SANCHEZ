# LaVaca API - Grupo 3

API desarrollada para la asignatura **Arquitectura de Software** en **NestJS**, aplicando **arquitectura en capas** con almacenamiento **en memoria**.

## Integrantes
- Madeline Dayanna Ramírez Tumbaco
- Sylvia Sánchez

## Arquitectura y modalidad
- **Framework:** NestJS (Node.js / TypeScript)
- **Arquitectura:** Arquitectura en capas (`controllers`, `services`, `repositories`, `dtos`, `entities`)
- **Persistencia:** Datos en memoria

## Módulos y casos de uso

### Módulo `users` (Madeline Ramírez)
- `POST /users/register` — Registro de usuario con validaciones
- `POST /users/login` — Inicio de sesión
- `GET /users` — Listar todos los usuarios
- `GET /users/:email` — Consultar usuario por correo
- `POST /users/reset-password` — Restablecer contraseña
- `PATCH /users/profile/:email` — Actualizar perfil de usuario

### Módulos `metas` y `friends` (Sylvia Sánchez)
- En desarrollo / por integrar.

## Cómo ejecutar el proyecto

```bash
npm install
npm run start:dev
