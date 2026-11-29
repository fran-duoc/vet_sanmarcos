# Manual Técnico — Veterinaria San Marcos

## 1. Stack Tecnológico
- **Frontend:** React 19, Vite 8, React Router v7, React Bootstrap 5, Axios, Vitest + React Testing Library.
- **Backend:** Java 17, Spring Boot 4, Spring Security, JJWT 0.12.6, Spring Data JPA, Spring HATEOAS, Flyway, MySQL Connector, SpringDoc OpenAPI.

## 2. Arquitectura y Flujo de Datos
1. **Autenticación (`AuthController` + `JwtUtil` + `AuthService.js`):**
   - El cliente envía credenciales a `POST /api/auth/login`.
   - Spring Security verifica el hash **BCrypt** almacenado en la tabla `usuario`.
   - `JwtUtil` genera un JWT firmado con HMAC-SHA256 que incluye `sub` (username) y claim `rol` (`ROLE_ADMIN` o `ROLE_USER`), con expiración de 10 horas.
   - `AuthContext.jsx` guarda `token` y `usuarioAutenticado` en `localStorage`.
2. **Interceptores Axios (`src/services/api.js`):**
   - Cada petición saliente adjunta automáticamente `Authorization: Bearer <token>`.
   - Respuestas `401 Unauthorized` limpian el estado de sesión expirada.
3. **Control de Acceso en Backend (`SecurityConfig.java`):**
   - `GET /api/v1/productos/**`: roles `USER` o `ADMIN`.
   - `POST`, `PUT`, `DELETE /api/v1/productos/**`: exclusivo `ADMIN`.
   - `/api/v1/clientes/**` y `/api/v1/pedidos/**`: usuarios autenticados.
   - CORS habilitado para `http://localhost:5173`.
4. **Control de Acceso en Frontend (`ProtectedRoute.jsx` + `App.jsx`):**
   - `/perfil` requiere sesión activa.
   - `/productos/nuevo`, `/productos/editar/:id`, `/clientes`, `/clientes/nuevo`, `/clientes/editar/:id` requieren `requireAdmin`.

## 3. Base de Datos y Migraciones Flyway
- `V2__init.sql`: Crea tablas `cliente`, `producto`, `pedido`, `usuario`.
- `V3__datos_iniciales.sql`: Inserta usuarios iniciales (`admin`, `admin@vetsanmarcos.cl`, `user`) con contraseñas cifradas en BCrypt, además de clientes, productos y pedidos de prueba.
