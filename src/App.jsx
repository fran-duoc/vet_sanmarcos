import { Route, Routes } from 'react-router-dom';
import './App.css';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './views/Home';
import Productos from './views/Productos';
import DetalleProducto from './views/DetalleProducto';
import Login from './views/Login';
import Registro from './views/Registro';
import Carrito from './views/Carrito';
import MiPerfil from './views/MiPerfil';
import Nosotros from './views/Nosotros';
import NotFound from './views/NotFound';

// Cambiado de Book a Cliente
import ClienteList from './components/ClienteList';
import ClienteForm from './components/ClienteForm';
import ProductoForm from './components/ProductoForm';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Productos />} />
          <Route
            path="/productos/nuevo"
            element={
              <ProtectedRoute requireAdmin>
                <ProductoForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/productos/editar/:id"
            element={
              <ProtectedRoute requireAdmin>
                <ProductoForm />
              </ProtectedRoute>
            }
          />
          <Route path="/producto/:id" element={<DetalleProducto />} />
          <Route path="/detalle" element={<DetalleProducto />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route
            path="/perfil"
            element={
              <ProtectedRoute>
                <MiPerfil />
              </ProtectedRoute>
            }
          />

          {/* Rutas de Clientes (solo Administrador) */}
          <Route
            path="/clientes"
            element={
              <ProtectedRoute requireAdmin>
                <ClienteList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clientes/nuevo"
            element={
              <ProtectedRoute requireAdmin>
                <ClienteForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/clientes/editar/:id"
            element={
              <ProtectedRoute requireAdmin>
                <ClienteForm />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;