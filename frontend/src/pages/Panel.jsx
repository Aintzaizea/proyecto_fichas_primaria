import { useNavigate } from "react-router"
import { useAuth } from "../context/AuthContext"

export const Panel = () => {
    const { usuario, logout } = useAuth()
    const navigate = useNavigate()
    const cerrarSesion = () => {
        logout() 
        navigate("/login") //al cerrar sesióm nos vamos al login
    }
    return (

        <div>
            <h1>Mi panel</h1>
            <p>¡Hola {usuario.nombre}! Tienes un rol de {usuario.rol}</p>
            <button onClick={cerrarSesion}>Cerrar sesión</button>
        </div>
    )
};
