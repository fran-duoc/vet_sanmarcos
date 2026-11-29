# Veterinaria San Marcos — Plataforma Full-Stack (React + Spring Boot)

Aplicación web Full-Stack para la **Clínica Veterinaria San Marcos**, compuesta por una SPA en **React 19 + Vite** (`vet_sanmarcos`) y un backend REST en **Java 17 + Spring Boot** (`vet-sanmarcos-spring`) con seguridad **JWT**, cifrado **BCrypt**, **Spring Data JPA** y migraciones **Flyway** sobre **MySQL**.

---

## 🏗️ Arquitectura General

- **Frontend (`vet_sanmarcos`):** `http://localhost:5173` — React 19, Vite, React Router v7, React Bootstrap, Axios (con interceptor JWT `Bearer`), Vitest.
- **Backend (`vet-sanmarcos-spring`):** `http://localhost:8081` — Spring Boot, Spring Security (Stateless JWT), Spring Data JPA, HATEOAS, Flyway, OpenAPI/Swagger, JUnit 5 + Mockito.

---

## 🚀 Instalación y Ejecución

### 1. Backend (`vet-sanmarcos-spring`)
Requiere **Java 17+** y **MySQL** en `localhost:3306` (la base `vet_san_marcos` se crea automáticamente si no existe).

```bash
cd vet-sanmarcos-spring/microservices
./mvnw spring-boot:run
```
- API disponible en: `http://localhost:8081`
- Swagger UI: `http://localhost:8081/swagger-ui.html`
- Pruebas unitarias Backend:
```bash
./mvnw test -Dtest=AuthControllerTest,JwtUtilTest,ProductoServiceTest,ClienteServiceTest
```

### 2. Frontend (`vet_sanmarcos`)
Requiere **Node.js 18+**.

```bash
cd vet_sanmarcos
npm install
npm run dev
```
- Aplicación disponible en: `http://localhost:5173`
- Pruebas unitarias Frontend (Vitest):
```bash
npx vitest run
```
- Compilación de producción:
```bash
npm run build
```

---

## 🔐 Credenciales de Prueba (Flyway `V3__datos_iniciales.sql`)

| Rol | Usuario / Email | Contraseña | Permisos |
| :--- | :--- | :--- | :--- |
| **Administrador** | `admin` / `admin@vetsanmarcos.cl` | `admin123` | CRUD completo de Productos y Clientes |
| **Usuario / Cliente** | `user` | `user123` | Consulta de catálogo, carrito y perfil |

---

## 📂 Estructura del Frontend (`vet_sanmarcos`)

```text
vet_sanmarcos/
├── index.html                    # Plantilla HTML5 semántica (lang="es")
├── vite.config.js                # Configuración Vite y Vitest (jsdom)
├── ERS.md                        # Especificación de Requisitos IEEE 830
├── Plan de pruebas.md            # Plan de pruebas unitarias FE y BE
├── Manual_Tecnico.md             # Documentación técnica de arquitectura
├── Manual_Usuario.md             # Guía de uso para clientes y administradores
├── public/                       # Video institucional y recursos estáticos
└── src/
    ├── App.jsx                   # Enrutamiento SPA y rutas protegidas por rol
    ├── App.css / index.css       # Estilos globales, modo oscuro y media queries
    ├── context/
    │   ├── AuthContext.jsx       # Estado global JWT, login, registro y logout
    │   └── CartContext.jsx       # Carrito de compras persistido
    ├── services/
    │   ├── api.js                # Configuración Axios + interceptor Bearer JWT
    │   ├── AuthService.js        # Peticiones /api/auth/login y /register
    │   ├── productoService.js    # CRUD /api/v1/productos y mapeadores
    │   └── ClienteService.jsx    # CRUD /api/v1/clientes
    ├── components/               # Header, Footer, ProtectedRoute, Formularios y Tests
    └── views/                    # Home, Productos, DetalleProducto, Carrito, Login, Registro, MiPerfil, Nosotros
```
