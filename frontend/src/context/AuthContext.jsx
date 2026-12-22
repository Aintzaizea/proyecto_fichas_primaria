import { createContext, useContext, useEffect, useState } from 'react';
import { login as loginServicio, obtenerPerfil } from '../services/auth';

//aquí guardamos el usuario y las funciones de sesión

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [usuario, setUsuario] = useState(null);
    const [cargando, setCargando] = useState(true);

    //al arrancar la app comprobamos que el token guardado sigue siendo correcto

    useEffect(() => {
        // useEffect no puede ser async, por eso lo hacemos dentro
        async function comprobarSesion() {
            const token = localStorage.getItem("token");
            if (!token) { //si no hay token fuera
                setCargando(false)
                return
            }

            try {
                const perfil = await obtenerPerfil(token);
                setUsuario({  // guarda solo los datos que necesita la app
                    id: perfil._id,
                    nombre: perfil.nombre,
                    email: perfil.email,
                    rol: perfil.rol,
                    cambiarPassword: perfil.cambiarPassword,
                });
            } catch {
                // Token caducado o cuenta bloqueada: borramos el token
                localStorage.removeItem('token');
            }

            setCargando(false);
        }

        comprobarSesion();
    }, []); //el array vacío hace que se ejecute solo al montar el componente

    //llama al backend, guarda el token y apunta el usuario
    const login = async (email, password) => {
        const datos = await loginServicio(email, password);
        // guarda el token para mantener la sesión abierta aunque refresque
        localStorage.setItem('token', datos.token);
        // guarda el usuario en el estado
        setUsuario(datos.usuario);
        return datos.usuario;
    };

    //borra el token y olvida el usuario
    const logout = () => {
        localStorage.removeItem('token'); //borramos token guardado
        setUsuario(null);
    };

    //provider comparte "value" con todos los componentes que envuelve
    return (
        <AuthContext.Provider value={{ usuario, cargando, login, logout }}>
            {children} {/* los componentes que van dentro de <AuthProvider> */}
        </AuthContext.Provider>
    );
};

// atajo para leer la caja desde cualquier componente
export const useAuth = () => {
    return useContext(AuthContext);
};
