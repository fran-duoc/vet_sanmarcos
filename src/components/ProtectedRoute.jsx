import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ children, requireAdmin = false }) {
  const { estaAutenticado, esAdmin } = useAuth();

  if (!estaAutenticado) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && !esAdmin) {
    return <Navigate to="/productos" replace />;
  }

  return children;
}

export default ProtectedRoute;
