# Especificación de Requisitos de Software (ERS) — IEEE 830
## Proyecto: Veterinaria San Marcos (Arquitectura Full-Stack)

**Versión:** 2.0  
**Estándar:** IEEE Std 830-1998  
**Repositorios:**
- **Frontend:** `vet_sanmarcos` (React 19 + Vite + React Router v7 + React Bootstrap + Axios)
- **Backend:** `vet-sanmarcos-spring` (Java 17 + Spring Boot + Spring Security + JWT + JPA/Hibernate + Flyway + MySQL)

---

## 1. Introducción

### 1.1 Propósito
Este documento define la Especificación de Requisitos de Software (ERS) bajo el estándar IEEE 830 para la plataforma Full-Stack de **Veterinaria San Marcos**. Su objetivo es documentar con precisión los requisitos funcionales, no funcionales, arquitectura cliente-servidor, seguridad JWT y trazabilidad de pruebas unitarias.

### 1.2 Alcance
El sistema comprende una aplicación web SPA en **React + Vite** (`http://localhost:5173`) conectada mediante **Axios** vía API REST a un microservicio en **Java Spring Boot** (`http://localhost:8081`) con persistencia en **MySQL** gestionada por **JPA/Hibernate** y migraciones versionadas con **Flyway**.

El sistema permite:
- Registro y autenticación segura mediante **JWT (JSON Web Tokens)** y cifrado **BCrypt**.
- Control de acceso basado en roles (`ROLE_ADMIN` y `ROLE_USER`).
- Gestión CRUD completa de **Productos**, **Clientes** y **Pedidos** con enlaces HATEOAS.
- Catálogo interactivo con búsqueda, filtrado por categoría, vista de detalle y carrito de compras.
- Documentación interactiva del API mediante **OpenAPI / Swagger UI** (`/swagger-ui.html`).

### 1.3 Definiciones, Acrónimos y Abreviaturas
- **ERS:** Especificación de Requisitos de Software.
- **SPA:** Single Page Application.
- **API REST:** Interfaz de programación de aplicaciones basada en HTTP/JSON y HATEOAS.
- **JWT:** JSON Web Token, estándar RFC 7519 para autenticación stateless.
- **BCrypt:** Algoritmo adaptativo de hash para contraseñas (`BCryptPasswordEncoder`).
- **CORS:** Cross-Origin Resource Sharing.
- **Flyway:** Herramienta de migración y versionado de esquemas SQL.

---

## 2. Descripción General

### 2.1 Perspectiva del Producto (Arquitectura Full-Stack)
```text
┌────────────────────────────┐         HTTP/JSON + Bearer JWT        ┌──────────────────────────────────┐
│  Frontend SPA (React 19)   │  ──────────────────────────────────►  │  Backend API (Spring Boot 8081)  │
│  Vite + Axios + Bootstrap  │  ◄──────────────────────────────────  │  Spring Security + JwtFilter     │
│  http://localhost:5173     │         HATEOAS / JSON Responses      │  Controllers → Services → JPA    │
└────────────────────────────┘                                       └────────────────┬─────────────────┘
                                                                                      │ JDBC / Flyway
                                                                                      ▼
                                                                     ┌──────────────────────────────────┐
                                                                     │   MySQL (vet_san_marcos)         │
                                                                     │   V2__init.sql / V3__datos...    │
                                                                     └──────────────────────────────────┘
```

### 2.2 Actores y Roles del Sistema
| Actor | Rol Backend | Capacidades |
| :--- | :--- | :--- |
| **Visitante (No autenticado)** | N/A | Navegar por Inicio, Nosotros, Login, Registro, Carrito y consultar vistas públicas. |
| **Cliente (`USER`)** | `ROLE_USER` | Iniciar sesión con JWT, consultar productos (`GET`), ver Mi Perfil (`/perfil`), gestionar carrito y realizar pedidos. |
| **Administrador (`ADMIN`)** | `ROLE_ADMIN` | Todas las capacidades de Cliente + CRUD completo de Productos (`/productos/nuevo`, `/productos/editar/:id`, `POST/PUT/DELETE`) y gestión de Clientes (`/clientes`). |

---

## 3. Requisitos Funcionales (RF)

| ID | Nombre | Descripción y Evidencia en Código | Estado |
| :--- | :--- | :--- | :--- |
| **RF-01** | **Autenticación JWT** | `Login.jsx` + `AuthContext.jsx` + `AuthService.js` envían credenciales a `POST /api/auth/login`. `AuthController.java` valida hash BCrypt y emite token firmado con `JwtUtil.java`. | `IMPLEMENTADO` |
| **RF-02** | **Registro de Usuarios** | `FormularioRegistro.jsx` valida nombre, RUT, correo, teléfono (`+569XXXXXXXX`), mayoría de edad (+18), tenencia de mascotas y contraseña segura; invoca `POST /api/auth/register`. | `IMPLEMENTADO` |
| **RF-03** | **Cierre de Sesión** | `Header.jsx` y `MiPerfil.jsx` invocan `logout()` en `AuthContext.jsx`, eliminando `token` y `usuarioAutenticado` de `localStorage`. | `IMPLEMENTADO` |
| **RF-04** | **Inicio y Multimedia** | `Home.jsx` presenta banner institucional, galería de clínica y reproductor de video HTML5 local dentro de estructura semántica `<main>`. | `IMPLEMENTADO` |
| **RF-05** | **Catálogo de Productos REST** | `Productos.jsx` consume `GET /api/v1/productos` mediante `productoService.js`, soporta búsqueda en tiempo real y filtrado por categoría. | `IMPLEMENTADO` |
| **RF-06** | **CRUD Productos (ADMIN)** | `ProductoForm.jsx` y panel admin en `Productos.jsx` permiten crear (`POST`), editar (`PUT`) y eliminar (`DELETE`) productos en `ProductoController.java`. | `IMPLEMENTADO` |
| **RF-07** | **Detalle de Producto** | `DetalleProducto.jsx` muestra ficha ampliada, categoría, especie y selector de cantidad para agregar al carrito. | `IMPLEMENTADO` |
| **RF-08** | **Carrito de Compras** | `CartContext.jsx` y `Carrito.jsx` gestionan ítems, cantidades, cálculo en CLP y simulación de checkout. | `IMPLEMENTADO` |
| **RF-09** | **CRUD Clientes (ADMIN)** | `ClienteList.jsx` y `ClienteForm.jsx` consumen `/api/v1/clientes` mediante `ClienteService.jsx` contra `ClienteController.java`. | `IMPLEMENTADO` |
| **RF-10** | **Gestión de Pedidos** | `PedidoController.java` y `PedidoService.java` exponen endpoints REST `/api/v1/pedidos` persistidos en tabla `pedido`. | `IMPLEMENTADO` |
| **RF-11** | **Rutas Protegidas por Rol** | `ProtectedRoute.jsx` bloquea `/perfil` a usuarios no autenticados y restringe `/productos/nuevo`, `/productos/editar/:id` y `/clientes/*` a `ROLE_ADMIN`. | `IMPLEMENTADO` |
| **RF-12** | **Validación UX y Focus** | Todos los formularios (`FormularioRegistro`, `Login`, `ClienteForm`, `ProductoForm`, `FormularioContacto`) asocian `<label htmlFor>`, usan `autoComplete`, validan por campo y ejecutan `.focus()` en el primer error. | `IMPLEMENTADO` |
| **RF-13** | **Tema Claro / Oscuro** | `Header.jsx` permite alternar modo claro/oscuro persistido en `localStorage` (`tema`). | `IMPLEMENTADO` |

---

## 4. Requisitos No Funcionales (RNF)

| ID | Categoría | Descripción y Evidencia Real | Estado |
| :--- | :--- | :--- | :--- |
| **RNF-01** | **Semántica HTML5 y Responsividad** | Uso estricto de `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` y breakpoints `@media` en `App.css` para escritorio, tablet (`<=992px`) y móvil (`<=768px`). | `IMPLEMENTADO` |
| **RNF-02** | **Seguridad JWT y BCrypt** | `SecurityConfig.java` configura sesión `STATELESS`, `JwtFilter` valida `Authorization: Bearer <token>` y `BCryptPasswordEncoder` cifra contraseñas. | `IMPLEMENTADO` |
| **RNF-03** | **CORS Configurado** | `CorsConfig.java` y `SecurityConfig.java` habilitan peticiones desde `http://localhost:5173` para `GET`, `POST`, `PUT`, `DELETE`, `OPTIONS`. | `IMPLEMENTADO` |
| **RNF-04** | **Persistencia Relacional y Flyway** | Esquema versionado en `V2__init.sql` y datos semilla en `V3__datos_iniciales.sql` sobre MySQL con Spring Data JPA. | `IMPLEMENTADO` |
| **RNF-05** | **Documentación API OpenAPI** | `OpenApiConfig.java` expone Swagger UI para inspección y prueba de endpoints REST. | `IMPLEMENTADO` |
| **RNF-06** | **Calidad y Pruebas Unitarias** | Frontend cubierto con **Vitest + React Testing Library** (`*.test.jsx`/`*.test.js`) y Backend con **JUnit 5 + Mockito + DataFaker** (`*Test.java`). | `IMPLEMENTADO` |

---

## 5. Matriz de Trazabilidad

| Indicador Rúbrica | Requisito(s) | Componentes / Archivos | Pruebas Asociadas |
| :--- | :--- | :--- | :--- |
| **IE1.1.2 / IE2.1.2** | RNF-01, RF-04 | `index.html`, `App.css`, `Home.jsx`, `Header.jsx`, `Footer.jsx` | `Header.test.jsx` |
| **IE1.2.2** | RF-02, RF-12 | `FormularioRegistro.jsx`, `Login.jsx`, `ClienteForm.jsx`, `ProductoForm.jsx`, `FormularioContacto.jsx` | `FormularioRegistro.test.jsx`, `Login.test.jsx`, `FormularioContacto.test.jsx` |
| **IE2.3.2** | RNF-06 | `vite.config.js`, `src/**/*.test.*`, `microservices/src/test/java/**/*Test.java` | Suite Vitest + Suite JUnit 5 |
| **IE3.1.2** | RNF-04, RF-06, RF-09, RF-10 | `V2__init.sql`, `V3__datos_iniciales.sql`, `ProductoController`, `ClienteController`, `PedidoController` | `ProductoServiceTest.java`, `ClienteServiceTest.java` |
| **IE3.2.2** | RF-05, RF-06, RF-09 | `api.js`, `AuthService.js`, `productoService.js`, `ClienteService.jsx`, `CorsConfig.java` | `productoService.test.js`, `api.test.js` |
| **IE3.3.2** | RF-01, RF-11, RNF-02 | `SecurityConfig.java`, `JwtUtil.java`, `JwtFilter.java`, `AuthController.java`, `AuthContext.jsx`, `ProtectedRoute.jsx` | `AuthControllerTest.java`, `JwtUtilTest.java` |
