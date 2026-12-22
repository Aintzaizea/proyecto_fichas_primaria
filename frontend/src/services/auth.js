const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

async function peticion(ruta, opciones = {}) {
  try {
    const respuesta = await fetch(`${API_URL}${ruta}`, {
      ...opciones, // esparce las opciones recibidas (method, body...)
      headers: {
        'Content-Type': 'application/json',
        ...opciones.headers, // añade solo las cabeceras extra (ej. Authorization)
      },
    });

    // si viene vacío o no es JSON válido, devuelve {} para que no se fastidie
    const datos = await respuesta.json().catch(() => ({}));

    if (!respuesta.ok) {
      throw new Error(datos.mensaje || 'Ha ocurrido un error'); // salta al catch
    }

    return datos;
  } catch (error) {
    // fetch lanza un TypeError cuando no consigue conectar
    if (error instanceof TypeError) {
      throw new Error('No se pudo conectar con el servidor');
    }
    throw error; 
  }
}

export function login(email, password) {
  return peticion('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }), // POST porque envío datos en el body
  });
}

export function obtenerPerfil(token) { //es un GET (valor por defecto).
  return peticion('/auth/perfil', {
    headers: { Authorization: `Bearer ${token}` },
  });
}