# LaVaca API - Grupo 3

API desarrollada para la asignatura **Arquitectura de Software** en **NestJS**, aplicando **arquitectura en capas** con almacenamiento **en memoria**.

## Integrantes
- Madeline Dayanna Ramírez Tumbaco
- Sylvia Soraya Sánchez Soria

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

### Módulo `metas` (Sylvia Sánchez)

- `POST /metas` — Crear una nueva meta o "vaca" de ahorro
- `GET /metas` — Listar todas las metas registradas
- `GET /metas/user/:email` — Consultar las metas creadas o donde participa un usuario
- `GET /metas/:id` — Ver el detalle de una meta específica
- `POST /metas/:id/invite` — Invitar a un amigo/usuario a participar en la meta
- `PATCH /metas/:id` — Editar o modificar una meta activa
- `PATCH /metas/:id/close` — Cerrar una meta

### Módulo `friends` (Sylvia Sánchez)

- `POST /friends/request` — Enviar solicitud de amistad entre usuarios
- `GET /friends` — Listar todas las solicitudes registradas
- `GET /friends/pending/:email` — Consultar solicitudes de amistad pendientes de un usuario
- `GET /friends/:email` — Listar amigos aceptados de un usuario
- `PATCH /friends/accept/:id` — Aceptar una solicitud de amistad
- `PATCH /friends/reject/:id` — Rechazar una solicitud de amistad


## Cómo ejecutar el proyecto

```bash
npm install
npm run start:dev
