import { useState } from 'react';
import { useNavigate } from 'react-router'; // para cambiar de página desde el código
import { useAuth } from '../context/AuthContext';

export const Login = () => {
    const { login } = useAuth(); // la función login del contexto
    const navigate = useNavigate();

    // Estados del formulario
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(''); // mensaje de error a mostrar
    const [enviando, setEnviando] = useState(false); // true mientras espera al backend

    // Se ejecuta al enviar el formulario
    const manejarEnvio = async (event) => {
        event.preventDefault(); // evita que el formulario recargue la página
        setError(''); // borra el error del intento anterior
        setEnviando(true); // desactiva el botón para no enviar dos veces

        try {
            await login(email, password);
            navigate('/panel'); // si va bien, entramos al panel
        } catch (err) {
            setError(err.message); // el mensaje de error del backend
        }

        setEnviando(false); // vuelve a activar el botón
    };


    return (
        <form onSubmit={manejarEnvio}>
            <h1>Iniciar sesión</h1>

            {/* htmlFor une la etiqueta con el input que tiene ese id */}
            <label htmlFor="email">Email</label>
            <input
                id="email"
                type="email"
                value={email} // muestra lo que hay en el estado
                onChange={(event) => setEmail(event.target.value)} // actualiza al escribir
                required // el navegador no deja enviarlo vacío
            />

            <label htmlFor="password">Contraseña</label>
            <input
                id="password"
                type="password" // oculta los caracteres con ****
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
            />

            {/* solo sale si hay error */}
            {error && <p>{error}</p>}

            {/* disabled bloquea el botón mientras se está enviando */}
            <button type="submit" disabled={enviando}>
                Entrar
            </button>
        </form>
    );
};