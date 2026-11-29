# Plan de Pruebas Unitarias — Veterinaria San Marcos (Full-Stack)

**Proyecto:** Veterinaria San Marcos (`vet_sanmarcos` + `vet-sanmarcos-spring`)  
**Frameworks:**
- **Frontend:** Vitest + React Testing Library + `@testing-library/jest-dom` + `jsdom`
- **Backend:** JUnit 5 + Mockito + DataFaker (`spring-boot-starter-test`)

---

## 1. Pruebas Unitarias Frontend (Vitest)

Ejecución: `npx vitest run`

| ID | Módulo / Archivo | Caso de Prueba | Preparación (Arrange) | Acción (Act) | Resultado Esperado (Assert) | Estado |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **PU-FE-01** | `Header.test.jsx` | Renderiza título, subtítulo y menú | `itemsMenu` mock + `MemoryRouter`, `AuthProvider`, `CartProvider` | Renderizar `<Header />` | Muestra `<h1>` "Veterinaria San Marcos" y enlaces | Pasa |
| **PU-FE-02** | `Header.test.jsx` | Alterna Modo Claro / Modo Oscuro | Renderizar `<Header />` en modo claro | Click en botón alternar tema | Cambia texto a "Modo Claro" y guarda `tema=oscuro` | Pasa |
| **PU-FE-03** | `TarjetaProducto.test.jsx` | Cambia estado de favorito | Mock de producto en `MemoryRouter` + `CartProvider` | Click en botón favoritos | Texto cambia a "Guardado en favoritos" | Pasa |
| **PU-FE-04** | `TarjetaProducto.test.jsx` | Feedback al agregar al carrito | Mock de producto en `CartProvider` | Click en "Agregar al carrito" | Muestra "¡Agregado al carrito!" | Pasa |
| **PU-FE-05** | `FormularioContacto.test.jsx` | Ingreso de texto en campo Nombre | Renderizar `<FormularioContacto />` | `fireEvent.change` con "Julio" | El valor del input es "Julio" | Pasa |
| **PU-FE-06** | `FormularioRegistro.test.jsx` | Validación veterinaria de mascotas | Renderizar `<FormularioRegistro />` | Enviar vacío, marcar Sí/No | Valida radio obligatorio y habilita/deshabilita cantidad | Pasa |
| **PU-FE-07** | `Login.test.jsx` | Validación de campos vacíos | Renderizar `<Login />` | Click en "INGRESAR" vacío | Muestra errores en correo y contraseña | Pasa |
| **PU-FE-08** | `Login.test.jsx` | Autenticación exitosa (admin) | Credenciales válidas en inputs | Click en "INGRESAR" | Guarda sesión en `localStorage` y redirige | Pasa |
| **PU-FE-09** | `Login.test.jsx` | Rechazo de credenciales inválidas | Credenciales erróneas | Click en "INGRESAR" | Muestra alerta de error y no guarda sesión | Pasa |
| **PU-FE-10** | `Carrito.test.jsx` | Cálculo de subtotal y total | Agregar producto `$45.990` | Click en `+` (2 unidades) | Total actualizado a `$91.980` | Pasa |
| **PU-FE-11** | `Carrito.test.jsx` | Eliminación de producto | Carrito con 1 producto | Click en "Eliminar" | Carrito vacío y mensaje correspondiente | Pasa |
| **PU-FE-12** | `productoService.test.js` | Mapeo Backend ↔ Frontend | Objetos JSON mock de producto | `mapearProductoBackendAFrontend` / inverso | Transformación exacta de campos y precios CLP | Pasa |
| **PU-FE-13** | `api.test.js` | Llamadas REST Axios (Auth, Productos, Clientes) | `vi.spyOn(axios, ...)` mockeado | Invocar servicios CRUD | Ejecutan `GET`/`POST`/`PUT`/`DELETE` a endpoints `8081` | Pasa |

---

## 2. Pruebas Unitarias Backend (JUnit 5 + Mockito)

Ejecución: `./mvnw test -Dtest=AuthControllerTest,JwtUtilTest,ProductoServiceTest,ClienteServiceTest`

| ID | Clase de Prueba | Caso de Prueba | Mocks / Datos | Resultado Esperado | Estado |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **PU-BE-01** | `AuthControllerTest` | Login exitoso retorna token JWT | `UsuarioRepository`, `PasswordEncoder`, `JwtUtil`, DataFaker | HTTP `200 OK` con `token` y `username` | Pasa |
| **PU-BE-02** | `AuthControllerTest` | Login con clave errónea | `passwordEncoder.matches` = `false` | HTTP `401 Unauthorized` | Pasa |
| **PU-BE-03** | `AuthControllerTest` | Registro de nuevo usuario | `existsByUsername` = `false`, `BCrypt` mock | HTTP `201 Created` y `save()` invocado 1 vez | Pasa |
| **PU-BE-04** | `JwtUtilTest` | Generación y validación de token | `JwtUtil` + DataFaker | `validateToken(token)` retorna `true` | Pasa |
| **PU-BE-05** | `JwtUtilTest` | Extracción de username | Token generado para usuario aleatorio | `extractUsername` coincide con usuario | Pasa |
| **PU-BE-06** | `JwtUtilTest` | Rechazo de token corrupto | Cadena `"token.totalmente.invalido"` | `validateToken` retorna `false` | Pasa |
| **PU-BE-07** | `ProductoServiceTest` | Guardar producto | `ProductoRepository` mock + DataFaker | Retorna producto guardado | Pasa |
| **PU-BE-08** | `ProductoServiceTest` | Listar todos los productos | Lista de 2 productos DataFaker | Retorna lista de tamaño 2 | Pasa |
| **PU-BE-09** | `ProductoServiceTest` | Buscar producto por ID | `Optional.of(producto)` | Retorna producto presente | Pasa |
| **PU-BE-10** | `ProductoServiceTest` | Eliminar producto por ID | `doNothing().when(repo).deleteById` | Invoca `deleteById` 1 vez | Pasa |
| **PU-BE-11** | `ClienteServiceTest` | Guardar, listar y buscar cliente | `ClienteRepository` mock + DataFaker | Operaciones CRUD verificadas y `Optional.empty()` si no existe | Pasa |
