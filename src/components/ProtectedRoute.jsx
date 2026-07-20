import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute() {
    const { user } = useAuth();

    // Si no hay usuario activo, lo regresamos al login
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Si hay usuario, permitimos que vea las rutas "hijas" (el panel admin)
    return <Outlet />;
}