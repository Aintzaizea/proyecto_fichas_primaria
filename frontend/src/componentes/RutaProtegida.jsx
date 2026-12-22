import { Navigate } from 'react-router';
import { useAuth } from '../context/AuthContext';

export const RutaProtegida = ({ children }) => {

    const { usuario, cargando } = useAuth()
    if (cargando) {
        return <p>Cargando...</p>;
    }
    // Si no hay usuario, lo mandamos al login
    if (!usuario) {
        return <Navigate to="/login" replace />
    }
    return children; // Si hay usuario, mostramos la página que va dentro
}
